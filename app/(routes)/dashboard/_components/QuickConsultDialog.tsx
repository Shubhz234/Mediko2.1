'use client'

import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ArrowRight, Loader2, MessageSquare } from 'lucide-react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { doctorAgent } from './DoctorAgentCard'

type Props = {
    doctorAgent: doctorAgent
    children: React.ReactNode
}

const QuickConsultDialog = ({ doctorAgent, children }: Props) => {
    const [note, setNote] = useState<string>('')
    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false)
    const router = useRouter()

    const handleStartConsultation = async () => {
        setLoading(true)
        
        try {
            console.log('Creating session with doctor:', doctorAgent.specialist)
            const result = await axios.post('/api/session-chat', {
                notes: note || `Direct consultation with ${doctorAgent.specialist}`,
                selectedDoctor: doctorAgent
            })

            console.log('Session creation response:', result.data)
            
            if (result.data?.success && result.data?.sessionId) {
                toast.success(`Starting consultation with ${doctorAgent.specialist}`)
                setOpen(false)
                console.log('Navigating to session:', result.data.sessionId)
                router.push('/dashboard/medical-agent/' + result.data.sessionId)
            } else {
                console.error('Session creation failed:', result.data)
                toast.error('Failed to create consultation session')
            }
        } catch (error) {
            console.error('Error creating consultation:', error)
            toast.error('Failed to start consultation. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const handleQuickStart = async () => {
        // Start consultation without opening dialog
        setLoading(true)
        
        try {
            console.log('Quick starting session with doctor:', doctorAgent.specialist)
            const result = await axios.post('/api/session-chat', {
                notes: `Direct consultation with ${doctorAgent.specialist}`,
                selectedDoctor: doctorAgent
            })

            console.log('Quick start session response:', result.data)

            if (result.data?.success && result.data?.sessionId) {
                toast.success(`Starting consultation with ${doctorAgent.specialist}`)
                console.log('Quick navigating to session:', result.data.sessionId)
                router.push('/dashboard/medical-agent/' + result.data.sessionId)
            } else {
                console.error('Quick start session creation failed:', result.data)
                toast.error('Failed to create consultation session')
            }
        } catch (error) {
            console.error('Error creating consultation:', error)
            toast.error('Failed to start consultation. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-blue-600" />
                        Consult with {doctorAgent.specialist}
                    </DialogTitle>
                    <DialogDescription>
                        You can start the consultation directly or add your symptoms/concerns first.
                    </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Symptoms or Concerns (Optional)
                        </label>
                        <Textarea
                            placeholder="Describe your symptoms, concerns, or questions..."
                            className="mt-1 h-24"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                        />
                    </div>
                </div>

                <DialogFooter className="flex gap-2 sm:gap-0">
                    <Button
                        variant="outline"
                        onClick={handleQuickStart}
                        disabled={loading}
                        className="flex-1 sm:flex-none"
                    >
                        {loading ? (
                            <Loader2 className="animate-spin w-4 h-4 mr-2" />
                        ) : null}
                        Quick Start
                    </Button>
                    <Button
                        onClick={handleStartConsultation}
                        disabled={loading}
                        className="flex-1 sm:flex-none"
                    >
                        {loading ? (
                            <Loader2 className="animate-spin w-4 h-4 mr-2" />
                        ) : (
                            <ArrowRight className="w-4 h-4 mr-2" />
                        )}
                        Start Consultation
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default QuickConsultDialog
