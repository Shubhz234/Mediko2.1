"use client"

import axios from 'axios';
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { doctorAgent } from '../../_components/DoctorAgentCard';
import { Circle, Loader2, PhoneCall, PhoneOff } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { vapi } from '@/lib/vapi.sdk';
import { toast } from 'sonner';

export type SessionDetail = {
  conversation: Messages[],
  id: number,
  note: string,
  sessionId: string,
  report: JSON,
  selectedDoctor: doctorAgent,
  createdOn: string,
}

type Messages = {
  role: string,
  text: string,
}

const MedicalVoiceAgent = () => {
  const { sessionId } = useParams();
  const [sessionDetails, setSessionDetails] = useState<SessionDetail>()
  const [callStarted, setCallStarted] = useState(false)
  const [currentRole, setCurrentRole] = useState<string | null>()
  const [liveTranscript, setLiveTranscript] = useState<string>()
  const [messages, setmessages] = useState<Messages[]>([])
  const [loading, setLoading] = useState(false)
  const [callTimer, setCallTimer] = useState(0)
  const router = useRouter();

  useEffect(() => {
    sessionId && GetSessionDetails();
  }, [sessionId]);

  // Simple timer that increments every second when call is active
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (callStarted) {
      interval = setInterval(() => {
        setCallTimer(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [callStarted]);

  // Format seconds to MM:SS
  const formatTimer = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const GetSessionDetails = async () => {
    try {
      console.log('Fetching session details for:', sessionId);
      const result = await axios.get('/api/session-chat?sessionId=' + sessionId);
      console.log('Session details response:', result.data);
      
      if (result.data) {
        setSessionDetails(result.data);
      } else {
        console.error('No session data found for ID:', sessionId);
        toast.error('Session not found. Redirecting to dashboard...');
        setTimeout(() => {
          router.replace('/dashboard');
        }, 2000);
      }
    } catch (error) {
      console.error('Error fetching session details:', error);
      toast.error('Failed to load session. Redirecting to dashboard...');
      setTimeout(() => {
        router.replace('/dashboard');
      }, 2000);
    }
  }

  const StartCall = () => {
    setLoading(true);

    const handleError = (err: any) => {
      console.error("Vapi error:", err);
      setLoading(false);
      setCallStarted(false);
      setCurrentRole(null);
      setLiveTranscript("");

      // Handle specific error types
      if (err?.message?.toLowerCase().includes("network")) {
        toast.error("⚠️ Network issue detected. Please check your connection.");
      } else if (err?.message?.includes("krisp") || err?.message?.includes("WASM_OR_WORKER_NOT_READY")) {
        toast.error("⚠️ Audio processor error. Please refresh the page and try again.");
        console.warn("Krisp processor error detected in call handler");
      } else if (err?.message?.toLowerCase().includes("api key")) {
        toast.error("⚠️ Configuration error. Please contact support.");
      } else {
        toast.error("Something went wrong with the call. Please try again.");
      }

      // Attempt graceful cleanup
      try {
        vapi.stop();
      } catch (cleanupError) {
        console.error("Error during cleanup:", cleanupError);
      }
    };

    // Remove any existing error listeners to prevent duplicates
    vapi.removeAllListeners("error");
    
    // Attach error listener for this call
    vapi.on("error", handleError);

    // Set up event listeners before starting the call
    console.log('Starting call...');
    vapi.on('call-start', () => {
      console.log('Call started')
      setCallTimer(0); // Reset timer to 0 when call starts
      setCallStarted(true);
      setLoading(false);
    });

    vapi.on('call-end', () => {
      console.log('Call ended')
      setCallStarted(false);
      setCallTimer(0); // Reset timer to 0 when call ends
      setCurrentRole(null);
      setLiveTranscript('');

      // Clean up all listeners to prevent memory leaks
      try {
        vapi.off("error", handleError);
        vapi.removeAllListeners("message");
        vapi.removeAllListeners("speech-start");
        vapi.removeAllListeners("speech-end");
      } catch (cleanupError) {
        console.error("Error cleaning up listeners:", cleanupError);
      }
    });


    vapi.on('message', (message) => {
      const { role, transcriptType, transcript } = message;
      if (message.type === 'transcript') {
        console.log(`${message.role}: ${message.transcript}`);
        if (transcriptType == 'partial') {
          setLiveTranscript(transcript);
          setCurrentRole(role);
        } else if (transcriptType == 'final') {
          // Final transcript
          setmessages((prev: any) => [...prev, { role: role, text: transcript }])
          setLiveTranscript('')
          setCurrentRole(null);
        }
      }
    });

    vapi.on('speech-start', () => {
      console.log('Assistant started speaking');
      setCurrentRole('assistant');
    });

    vapi.on('speech-end', () => {
      console.log('Assistant stopped speaking');
      setCurrentRole('user');
    });

    const VapiAgentConfig = {
      name: 'AI Medical Voice Agent',
      firstMessage: "Hi, I'm your AI Medical Agent. Before we begin, may I know your name and age?",
      transcriber: {
        provider: "assembly-ai",
        language: "en",
      },
      voice: {
        provider: "vapi",
        voiceId: sessionDetails?.selectedDoctor?.voiceId,
        speed: 0.9,
      },
      model: {
        provider: 'openai',
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: sessionDetails?.selectedDoctor?.agentPrompt,
          }
        ]
      },
    }

    // Start the call
    try {
      //@ts-ignore
      vapi.start(VapiAgentConfig);
    } catch (error) {
      console.error('Error starting the call:', error);
      toast.error('Error starting the call. Please try again.');
      setLoading(false);
    }
  }

  const endCall = async () => {
    console.log('Ending call...');
    setLoading(true);

    try {
      // Stop the call with proper error handling
      vapi.stop();
      
      // Clean up all event listeners
      vapi.removeAllListeners();
      
      // Reset state
      setCallStarted(false);
      setCallTimer(0); // Reset timer to 0
      setCurrentRole(null);
      setLiveTranscript('');
      
      // Generate report
      const result = await GenerateReport();
      
      // Redirect to dashboard after call ends and report is generated
      toast.success('Report generated successfully!');
      router.replace('/dashboard');
      
    } catch (error: any) {
      console.error('Error ending call:', error);
      
      // Handle Krisp processor errors specifically
      if (error?.message?.includes('krisp') || error?.message?.includes('WASM_OR_WORKER_NOT_READY')) {
        toast.warning('Call ended with audio processor cleanup issues. This is normal.');
        console.warn('Krisp processor cleanup error - this is expected behavior');
      } else {
        toast.error('Error ending call. Please refresh the page.');
      }
      
      // Force state reset even if there's an error
      setCallStarted(false);
      setCallTimer(0); // Reset timer to 0
      setCurrentRole(null);
      setLiveTranscript('');
      
      // Still try to redirect
      setTimeout(() => {
        router.replace('/dashboard');
      }, 2000);
    } finally {
      setLoading(false);
    }
  };

  const GenerateReport = async () => {
    // Function to generate and save the report after the call ends

    const result = await axios.post('/api/medical-report', {
      messages: messages,
      sessionDetails: sessionDetails,
      sessionId: sessionId,
    })
    console.log(result.data);
    return result.data;
  }

  // Cleanup event listeners on component unmount
  useEffect(() => {
    return () => {
      try {
        // Clean up VAPI when component unmounts
        if (callStarted) {
          vapi.stop();
        }
        
        // Remove all listeners to prevent memory leaks
        vapi.removeAllListeners();
        
        // Reset timer
        setCallTimer(0);
        
      } catch (error: any) {
        // Suppress Krisp processor cleanup errors on unmount
        if (error?.message?.includes('krisp') || error?.message?.includes('WASM_OR_WORKER_NOT_READY')) {
          console.warn('Krisp processor cleanup during unmount - this is expected');
        } else {
          console.error('Error during component cleanup:', error);
        }
      }
    };
  }, [callStarted]);

  return (
    <div className='p-5 border rounded-3xl bg-secondary'>
      <div className='flex justify-between items-center p-3 border-b'>
        <h2 className='p-1 px-2 border rounded-md flex gap-2 items-center'><Circle className={`size-4 rounded-full ${callStarted ? 'bg-green-500' : 'bg-red-500'}`} />{callStarted ? 'Connected...' : 'Not Connected'}</h2>
        <h2 className={`font-bold text-xl ${callStarted ? 'text-green-600' : 'text-gray-400'}`}>
          {formatTimer(callTimer)}
        </h2>
      </div>

      {sessionDetails &&
        <div className='flex items-center flex-col mt-10'>
          {sessionDetails?.selectedDoctor?.image && sessionDetails.selectedDoctor.image.trim() !== '' ? (
            <Image
              src={sessionDetails.selectedDoctor.image}
              alt={sessionDetails?.selectedDoctor?.specialist || 'AI Doctor'}
              width={120}
              height={120}
              priority={true}
              className='w-[100px] h-[100px] rounded-full object-cover'
            />
          ) : (
            <div className='w-[100px] h-[100px] rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center'>
              <span className='text-blue-600 font-bold text-2xl'>
                {sessionDetails?.selectedDoctor?.specialist?.charAt(0)?.toUpperCase() || 'D'}
              </span>
            </div>
          )}
          <h2 className='font-bold text-lg mt-2'>{sessionDetails?.selectedDoctor?.specialist}</h2>
          <p className='text-sm text-gray-400'>AI Medical Voice Agent</p>

          <div className='mt-12 overflow-y-auto flex flex-col items-center px-10 md:px-28 lg:52 xl:px-72'>
            {messages && messages.slice(-2).map((msg: Messages, i) => (
              <h2 className='text-gray-400 p-1 capitalize' key={i}>{msg.role}: {msg.text}</h2>
            ))}
            {liveTranscript && liveTranscript?.length > 0 && <h2 className='text-lg capitalize'>{currentRole}: {liveTranscript}</h2>}
          </div>

          {!callStarted ?
            <Button className='mt-20' onClick={StartCall} disabled={loading}>
              {loading ? <Loader2 className='animate-spin' /> : <PhoneCall />}
              Start Call
            </Button> :
            <Button variant='destructive' className='mt-20' onClick={endCall} disabled={loading}>
              {loading ? <Loader2 className='animate-spin' /> : <PhoneOff />} End Call
            </Button>}
        </div>
      }
    </div>
  )
}

export default MedicalVoiceAgent