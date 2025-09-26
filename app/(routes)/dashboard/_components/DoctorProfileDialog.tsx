'use client'

import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
    ArrowRight, 
    Crown, 
    Star, 
    Clock, 
    Users, 
    Award, 
    Stethoscope,
    MessageSquare,
    Phone,
    Video,
    CheckCircle,
    AlertTriangle,
    Bot
} from 'lucide-react'
import Image from 'next/image'
import { doctorAgent } from './DoctorAgentCard'
import QuickConsultDialog from './QuickConsultDialog'

type Props = {
    doctorAgent: doctorAgent
    children: React.ReactNode
}

const DoctorProfileDialog = ({ doctorAgent, children }: Props) => {
    const [open, setOpen] = useState(false)

    // Generate unique data for each doctor based on their ID
    const generateDoctorRating = (id: number) => {
        const ratings = [4.9, 4.8, 4.7, 4.6, 4.5, 4.8, 4.9, 4.7, 4.6, 4.8];
        return ratings[id % ratings.length] || 4.7;
    };

    const generateConsultationCount = (id: number) => {
        const counts = ["3,200+", "2,800+", "2,100+", "1,900+", "2,500+", "3,000+", "2,300+", "1,800+", "2,600+", "2,900+"];
        return counts[id % counts.length] || "2,000+";
    };

    const generateSpecializations = (specialist: string): string[] => {
        const baseSpecs: { [key: string]: string[] } = {
            "General Physician": ["General Medicine", "Preventive Care", "Health Screening", "Chronic Disease Management"],
            "Cardiologist": ["Heart Disease", "Cardiovascular Health", "Cardiac Imaging", "Preventive Cardiology"],
            "Dermatologist": ["Skin Conditions", "Cosmetic Dermatology", "Skin Cancer Screening", "Acne Treatment"],
            "Pediatrician": ["Child Health", "Vaccinations", "Growth Development", "Pediatric Care"],
            "Neurologist": ["Brain Health", "Nervous System", "Headache Management", "Neurological Disorders"],
            "Orthopedist": ["Bone Health", "Joint Care", "Sports Medicine", "Fracture Treatment"],
            "Psychiatrist": ["Mental Health", "Anxiety Treatment", "Depression Care", "Therapy Sessions"],
            "Gynecologist": ["Women's Health", "Reproductive Health", "Prenatal Care", "Gynecological Screening"]
        };
        return baseSpecs[specialist] || ["General Medicine", "Health Consultation", "Medical Guidance", "Preventive Care"];
    };

    const doctorDetails = {
        rating: generateDoctorRating(doctorAgent.id),
        totalConsultations: generateConsultationCount(doctorAgent.id),
        languages: ["English", "Hindi", "Marathi"],
        availability: "24/7 Available",
        specializations: generateSpecializations(doctorAgent.specialist),
        education: [
            "Advanced AI Medical Training",
            "Medical Knowledge Database",
            "Natural Language Processing"
        ],
        achievements: [
            "Top Rated AI Medical Assistant",
            "Excellence in AI Consultation",
            "Advanced Medical AI Technology"
        ]
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="w-[95vw] max-w-[95vw] sm:max-w-2xl md:max-w-3xl lg:max-w-4xl h-[90vh] max-h-[90vh] overflow-y-auto p-4 sm:p-6">
                {/* Notice */}
                <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
                    <div className="flex items-center gap-2 sm:gap-3">
                        <div className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 flex-shrink-0">
                            ⚠️
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-amber-800 dark:text-amber-200 text-sm sm:text-base">
                                Notice
                            </h3>
                            <p className="text-amber-700 dark:text-amber-300 text-xs sm:text-sm">
                                This is an AI medical assistant. Please use with caution.
                            </p>
                        </div>
                    </div>
                </div>

                <DialogHeader className="space-y-0 pb-4">
                    <div className="flex flex-col md:flex-row gap-3 sm:gap-4 md:gap-6">
                        {/* Doctor Image and Basic Info */}
                        <div className="flex flex-col items-center md:items-start flex-shrink-0">
                            <div className="relative">
                                {doctorAgent?.image && doctorAgent.image.trim() !== '' ? (
                                    <Image
                                        src={doctorAgent.image}
                                        alt={doctorAgent.specialist}
                                        width={200}
                                        height={200}
                                        className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full object-cover border-2 sm:border-4 border-white shadow-lg"
                                    />
                                ) : (
                                    <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center border-2 sm:border-4 border-white shadow-lg">
                                        <span className="text-blue-600 font-bold text-xl sm:text-2xl md:text-3xl">
                                            {doctorAgent?.specialist?.charAt(0)?.toUpperCase() || 'D'}
                                        </span>
                                    </div>
                                )}
                                <div className="absolute -bottom-1 -right-1">
                                    <Badge className={`${doctorAgent.subscriptionRequired ? 'bg-amber-500 text-white' : 'bg-green-600 text-white'} px-1 py-0.5 sm:px-1.5 sm:py-0.5 text-[10px] sm:text-xs`}>
                                        {doctorAgent.subscriptionRequired ? <Crown className='w-2 h-2 mr-0.5'/> : <CheckCircle className='w-2 h-2 mr-0.5'/>}
                                        {doctorAgent.subscriptionRequired ? 'Premium' : 'Free'}
                                    </Badge>
                                </div>
                            </div>
                            
                            {/* Rating and Stats */}
                            <div className="mt-2 sm:mt-3 text-center md:text-left">
                                <div className="flex items-center gap-1 justify-center md:justify-start flex-wrap">
                                    <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400 flex-shrink-0" />
                                    <span className="font-semibold text-sm sm:text-base">{doctorDetails.rating}</span>
                                    <span className="text-gray-500 text-xs sm:text-sm">({doctorDetails.totalConsultations})</span>
                                </div>
                                <div className="flex items-center gap-1 sm:gap-2 mt-1 text-xs sm:text-sm text-gray-600 justify-center md:justify-start">
                                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                                    <span className="truncate">{doctorDetails.availability}</span>
                                </div>
                            </div>
                        </div>

                        {/* Doctor Details */}
                        <div className="flex-1 min-w-0 text-center md:text-left">
                            <DialogTitle className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white leading-tight">
                                Dr. {doctorAgent.specialist}
                            </DialogTitle>
                            <DialogDescription className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300 mt-1">
                                Medical Specialist • Advanced Medical Knowledge
                            </DialogDescription>
                            
                            <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed line-clamp-3 sm:line-clamp-none">
                                {doctorAgent.description}
                            </p>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-3 sm:grid-cols-1 md:grid-cols-3 gap-2 sm:gap-3 mt-3 sm:mt-4">
                                <div className="bg-blue-50 dark:bg-blue-900/20 p-2 sm:p-3 rounded-lg text-center">
                                    <Users className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-blue-600 mx-auto mb-1" />
                                    <div className="text-[10px] sm:text-xs md:text-sm font-semibold text-blue-800 dark:text-blue-300 truncate">{doctorDetails.totalConsultations}</div>
                                    <div className="text-[8px] sm:text-[10px] md:text-xs text-blue-600 dark:text-blue-400">Consultations</div>
                                </div>
                                <div className="bg-green-50 dark:bg-green-900/20 p-2 sm:p-3 rounded-lg text-center">
                                    <Award className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-green-600 mx-auto mb-1" />
                                    <div className="text-[10px] sm:text-xs md:text-sm font-semibold text-green-800 dark:text-green-300">AI Powered</div>
                                    <div className="text-[8px] sm:text-[10px] md:text-xs text-green-600 dark:text-green-400">Technology</div>
                                </div>
                                <div className="bg-purple-50 dark:bg-purple-900/20 p-2 sm:p-3 rounded-lg text-center">
                                    <Star className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-purple-600 mx-auto mb-1" />
                                    <div className="text-[10px] sm:text-xs md:text-sm font-semibold text-purple-800 dark:text-purple-300">{doctorDetails.rating}/5</div>
                                    <div className="text-[8px] sm:text-[10px] md:text-xs text-purple-600 dark:text-purple-400">Rating</div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-2 mt-3 sm:mt-4">
                                <QuickConsultDialog doctorAgent={doctorAgent}>
                                    <Button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-xs sm:text-sm md:text-base py-2 px-3">
                                        <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                                        <span className="truncate">Start Consultation</span>
                                    </Button>
                                </QuickConsultDialog>
                                <Button variant="outline" className="flex-1 text-xs sm:text-sm md:text-base py-2 px-3">
                                    <Phone className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                                    <span className="truncate">Voice Call</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </DialogHeader>

                {/* Detailed Information Sections */}
                <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
                    {/* Specializations */}
                    <div>
                        <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3 flex items-center gap-2">
                            <Stethoscope className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                            AI Specializations
                        </h3>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {doctorDetails.specializations.map((spec: string, index: number) => (
                                <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs sm:text-sm px-2 py-1">
                                    {spec}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {/* Languages */}
                    <div>
                        <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3 flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                            Languages
                        </h3>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {doctorDetails.languages.map((lang: string, index: number) => (
                                <Badge key={index} variant="outline" className="border-green-200 text-green-700 dark:border-green-700 dark:text-green-300 text-xs sm:text-sm px-2 py-1">
                                    {lang}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {/* AI Training */}
                    <div>
                        <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3 flex items-center gap-2">
                            <Award className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                            AI Training & Capabilities
                        </h3>
                        <div className="space-y-1.5 sm:space-y-2">
                            {doctorDetails.education.map((edu: string, index: number) => (
                                <div key={index} className="flex items-center gap-2 text-sm sm:text-base text-gray-700 dark:text-gray-300">
                                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 flex-shrink-0" />
                                    <span>{edu}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Achievements */}
                    <div>
                        <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3 flex items-center gap-2">
                            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600" />
                            AI Achievements & Awards
                        </h3>
                        <div className="space-y-1.5 sm:space-y-2">
                            {doctorDetails.achievements.map((achievement: string, index: number) => (
                                <div key={index} className="flex items-center gap-2 text-sm sm:text-base text-gray-700 dark:text-gray-300">
                                    <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500 flex-shrink-0" />
                                    <span>{achievement}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Consultation Features */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-4 sm:p-6 rounded-lg">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mb-3 sm:mb-4">
                            What to Expect in Your AI Consultation
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                            <div className="flex items-start gap-2 sm:gap-3">
                                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                                <div>
                                    <h4 className="font-medium text-sm sm:text-base text-gray-800 dark:text-white">AI-Powered Analysis</h4>
                                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Advanced AI analysis of your symptoms</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-2 sm:gap-3">
                                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-0.5 flex-shrink-0" />
                                <div>
                                    <h4 className="font-medium text-sm sm:text-base text-gray-800 dark:text-white">24/7 Availability</h4>
                                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Get AI help anytime, anywhere</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-2 sm:gap-3">
                                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                                <div>
                                    <h4 className="font-medium text-sm sm:text-base text-gray-800 dark:text-white">Detailed AI Reports</h4>
                                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Comprehensive health analysis</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-2 sm:gap-3">
                                <Video className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 mt-0.5 flex-shrink-0" />
                                <div>
                                    <h4 className="font-medium text-sm sm:text-base text-gray-800 dark:text-white">Voice AI Interaction</h4>
                                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Natural conversation with AI</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Development Disclaimer */}
                    <div className="mt-8 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 text-amber-600 flex-shrink-0">
                                ⚠️
                            </div>
                            <div>
                                <h4 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">
                                    Notice
                                </h4>
                                <p className="text-sm text-amber-700 dark:text-amber-300">
                                    This is an AI medical assistant. Please use with caution and always consult with qualified healthcare professionals for serious medical concerns.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default DoctorProfileDialog
