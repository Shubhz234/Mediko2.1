import React from 'react'
import type { doctorAgent } from './DoctorAgentCard'
import Image from 'next/image'

type Props = {
    doctorAgent: doctorAgent,
    setSelectedDoctor: (d: doctorAgent) => void
    selectedDoctor?: doctorAgent | null
}

export const SuggestedDoctorCard = ({ doctorAgent, setSelectedDoctor, selectedDoctor }: Props) => {
    return (
        <div
            className={`flex flex-col items-center border rounded-2xl shadow p-5
                 hover:border-blue-500 cursor-pointer
                 ${selectedDoctor?.id === doctorAgent?.id ? 'border-blue-500' : ''}`}
            onClick={() => setSelectedDoctor(doctorAgent)}
        >
            {doctorAgent?.image && doctorAgent.image.trim() !== '' ? (
                <Image
                    src={doctorAgent.image}
                    alt={doctorAgent?.specialist || 'AI Doctor'}
                    width={70}
                    height={70}
                    priority={true}
                    className='w-[50px] h-[50px] rounded-4xl object-cover'
                />
            ) : (
                <div className='w-[50px] h-[50px] rounded-4xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center'>
                    <span className='text-blue-600 font-bold text-lg'>
                        {doctorAgent?.specialist?.charAt(0)?.toUpperCase() || 'D'}
                    </span>
                </div>
            )}
            <h2 className='font-bold text-sm text-center'>{doctorAgent?.specialist}</h2>
            <p className='text-xs text-center line-clamp-2'>{doctorAgent?.description}</p>
        </div>
    )
}
