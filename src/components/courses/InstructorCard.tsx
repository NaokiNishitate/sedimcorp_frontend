'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { User } from '@/types';
import { Mail, Phone, Award, Briefcase, GraduationCap } from 'lucide-react';

interface InstructorCardProps {
    instructor: User;
}

export const InstructorCard: React.FC<InstructorCardProps> = ({ instructor }) => {
    return (
        <Card className="hover:shadow-xl transition-all duration-300 border-gray-100 dark:border-navy-800 bg-white dark:bg-navy-900 overflow-hidden group rounded-3xl">
            <CardHeader className="pb-4">
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <div className="absolute inset-0 bg-primary-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity"></div>
                        <Avatar
                            src={instructor.profile_image}
                            name={instructor.full_name}
                            size="lg"
                            className="rounded-2xl border-2 border-white dark:border-navy-800 shadow-sm relative z-10"
                        />
                    </div>
                    <div>
                        <h4 className="text-lg font-black text-navy-800 dark:text-white tracking-tighter transition-colors group-hover:text-primary-500 dark:group-hover:text-blue-400">
                            {instructor.full_name}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-navy-400 font-medium transition-colors">{instructor.email}</p>
                        {instructor.professional_title && (
                            <Badge className="mt-2 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 border-none text-[9px] font-black uppercase tracking-widest px-2 py-0.5">
                                {instructor.professional_title}
                            </Badge>
                        )}
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-4 pb-6">
                {instructor.specialization && (
                    <div className="flex items-start gap-3 p-3 bg-gray-50/50 dark:bg-navy-800/50 rounded-2xl border border-transparent group-hover:border-gray-100 dark:group-hover:border-navy-700 transition-all">
                        <div className="p-1.5 bg-white dark:bg-navy-800 rounded-lg shadow-sm">
                            <Award className="w-3.5 h-3.5 text-amber-500" />
                        </div>
                        <div>
                            <p className="text-[9px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-[0.15em] mb-0.5">Especialización</p>
                            <p className="text-xs font-bold text-navy-700 dark:text-navy-200 transition-colors">{instructor.specialization}</p>
                        </div>
                    </div>
                )}

                {instructor.biography && (
                    <div className="flex items-start gap-3 px-1">
                        <div className="p-1.5 bg-primary-50 dark:bg-primary-500/10 rounded-lg">
                            <Briefcase className="w-3.5 h-3.5 text-primary-500" />
                        </div>
                        <div>
                            <p className="text-[9px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-[0.15em] mb-1">Perfil Profesional</p>
                            <p className="text-xs text-gray-600 dark:text-navy-300 leading-relaxed line-clamp-3 font-medium transition-colors">
                                {instructor.biography}
                            </p>
                        </div>
                    </div>
                )}

                <div className="pt-2 flex items-center justify-between border-t border-gray-50 dark:border-navy-800">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                            <Mail className="w-3.5 h-3.5 text-blue-500" />
                        </div>
                        <a href={`mailto:${instructor.email}`} className="text-[11px] font-black text-navy-600 dark:text-blue-400 hover:underline tracking-tight transition-colors">
                            Contactar
                        </a>
                    </div>
                    {instructor.phone && (
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                                <Phone className="w-3.5 h-3.5 text-emerald-500" />
                            </div>
                            <span className="text-[11px] font-black text-navy-600 dark:text-emerald-400 tracking-tight transition-colors">{instructor.phone}</span>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};

InstructorCard.displayName = 'InstructorCard';
