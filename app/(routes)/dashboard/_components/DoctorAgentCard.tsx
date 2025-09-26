import { Button } from '@/components/ui/button'
import { ArrowRight, Crown, Info } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import QuickConsultDialog from './QuickConsultDialog'
import DoctorProfileDialog from './DoctorProfileDialog'

export type doctorAgent = {
    id: number,
    specialist: string,
    description: string,
    image: string,
    agentPrompt: string,
    voiceId?: string,
    subscriptionRequired: boolean
}

type Props = {
    doctorAgent: doctorAgent
}


const DoctorAgentCard = ({ doctorAgent }: Props) => {
    return (
        <article className="bg-white dark:bg-slate-900 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group relative w-full max-w-sm mx-auto">
            {/* Clickable card area for profile */}
            <DoctorProfileDialog doctorAgent={doctorAgent}>
                <div className="cursor-pointer">
                    <div className="relative">
                        {doctorAgent?.image && doctorAgent.image.trim() !== '' ? (
                            <Image
                                src={doctorAgent.image}
                                alt={doctorAgent.specialist}
                                width={400}
                                height={300}
                                className='w-full h-36 xs:h-40 sm:h-48 md:h-52 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-300'
                            />
                        ) : (
                            <div className="w-full h-36 xs:h-40 sm:h-48 md:h-52 lg:h-56 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                                <span className="text-blue-600 font-bold text-3xl xs:text-4xl sm:text-5xl md:text-6xl">
                                    {doctorAgent?.specialist?.charAt(0)?.toUpperCase() || 'D'}
                                </span>
                            </div>
                        )}
                        
                        {/* subtle gradient overlay so text/badges are readable */}
                        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>

                        {/* subscription badge */}
                        <span className={`absolute top-2 left-2 sm:top-3 sm:left-3 text-[10px] xs:text-[11px] font-medium px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-md ${doctorAgent.subscriptionRequired ? 'rounded-full bg-white text-amber-500' : 'bg-green-600 text-white'}`}>
                            {doctorAgent.subscriptionRequired ? <Crown className='w-3 h-3 sm:w-4 sm:h-4'/> : 'Free'}
                        </span>

                        {/* Info icon overlay */}
                        <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 bg-white/90 backdrop-blur-sm rounded-full p-1.5 sm:p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <Info className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" />
                        </div>
                    </div>

                    <div className="p-3 sm:p-4 flex-1 flex flex-col">
                        <h3 className="font-semibold text-xs xs:text-sm sm:text-base group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                            {doctorAgent.specialist}
                        </h3>
                        <p className="mt-1 text-[10px] xs:text-xs text-gray-600 dark:text-gray-300 line-clamp-2 sm:line-clamp-3">{doctorAgent.description}</p>
                        
                        {/* Click to view profile hint */}
                        <p className="mt-2 text-[10px] xs:text-xs text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            Click to view profile
                        </p>
                    </div>
                </div>
            </DoctorProfileDialog>

            {/* Consultation button - separate from clickable area */}
            <div className="px-3 pb-3 sm:px-4 sm:pb-4">
                <div className="flex items-center gap-1.5 sm:gap-2">
                    <QuickConsultDialog doctorAgent={doctorAgent}>
                        <Button 
                            className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm py-2 sm:py-2.5"
                            onClick={(e) => e.stopPropagation()} // Prevent triggering profile dialog
                        >
                            <span className="hidden xs:inline">Consultation</span>
                            <span className="xs:hidden">Consult</span>
                            <ArrowRight size={14} className="sm:w-4 sm:h-4" />
                        </Button>
                    </QuickConsultDialog>
                    
                    {/* Quick profile button */}
                    <DoctorProfileDialog doctorAgent={doctorAgent}>
                        <Button 
                            variant="outline" 
                            size="icon"
                            className="hover:bg-blue-50 hover:border-blue-300 w-8 h-8 sm:w-10 sm:h-10"
                        >
                            <Info size={14} className="sm:w-4 sm:h-4" />
                        </Button>
                    </DoctorProfileDialog>
                </div>
            </div>
        </article>
    )
}

export default DoctorAgentCard