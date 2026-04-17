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
        <Card variant="elevated" className="hover:shadow-xl transition-shadow">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Avatar
                        src={instructor.profile_image}
                        name={instructor.full_name}
                        size="lg"
                    />
                    <div>
                        <CardTitle>{instructor.full_name}</CardTitle>
                        <CardDescription>{instructor.email}</CardDescription>
                        {instructor.professional_title && (
                            <Badge variant="primary" size="sm" className="mt-1">
                                {instructor.professional_title}
                            </Badge>
                        )}
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-3">
                {instructor.specialization && (
                    <div className="flex items-start gap-3">
                        <Award className="w-4 h-4 text-primary-500 mt-0.5" />
                        <div>
                            <p className="text-xs text-gray-500">Especialización</p>
                            <p className="text-sm text-gray-700">{instructor.specialization}</p>
                        </div>
                    </div>
                )}

                {instructor.biography && (
                    <div className="flex items-start gap-3">
                        <Briefcase className="w-4 h-4 text-primary-500 mt-0.5" />
                        <div>
                            <p className="text-xs text-gray-500">Biografía</p>
                            <p className="text-sm text-gray-700 line-clamp-3">{instructor.biography}</p>
                        </div>
                    </div>
                )}

                <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-primary-500 mt-0.5" />
                    <div>
                        <p className="text-xs text-gray-500">Correo</p>
                        <a href={`mailto:${instructor.email}`} className="text-sm text-primary-600 hover:underline">
                            {instructor.email}
                        </a>
                    </div>
                </div>

                {instructor.phone && (
                    <div className="flex items-start gap-3">
                        <Phone className="w-4 h-4 text-primary-500 mt-0.5" />
                        <div>
                            <p className="text-xs text-gray-500">Teléfono</p>
                            <p className="text-sm text-gray-700">{instructor.phone}</p>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

InstructorCard.displayName = 'InstructorCard';
