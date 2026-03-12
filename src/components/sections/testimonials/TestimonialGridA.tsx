'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

export interface Testimonial {
    id: string;
    quote: string;
    name: string;
    role: string;
    company: string;
    avatar: {
        src: string;
        alt: string;
        fallback: string;
    };
}

export interface TestimonialsGridAProps {
    heading: string;
    subheading: string;
    testimonials: Testimonial[];
}

export const TestimonialsGridA: React.FC<TestimonialsGridAProps> = ({
    heading,
    subheading,
    testimonials,
}) => {
    return (
        <section className="w-full py-16 md:py-20 lg:py-24 bg-background">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-12 md:mb-16 text-center">
                    <h2 className="mb-3 text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance">
                        {heading}
                    </h2>
                    <p className="text-lg md:text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
                        {subheading}
                    </p>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {testimonials.map((testimonial) => (
                        <Card
                            key={testimonial.id}
                            className="flex flex-col p-6 md:p-8 hover:shadow-lg transition-shadow duration-300"
                        >
                            {/* Quote */}
                            <blockquote className="mb-6 flex-1">
                                <p className="text-base md:text-lg text-foreground italic leading-relaxed">
                                    "{testimonial.quote}"
                                </p>
                            </blockquote>

                            {/* Divider */}
                            <div className="mb-6 h-px bg-border" />

                            {/* Author Info */}
                            <div className="flex items-center gap-4">
                                <Avatar className="h-12 w-12 md:h-14 md:w-14">
                                    <AvatarImage
                                        src={testimonial.avatar.src}
                                        alt={testimonial.avatar.alt}
                                    />
                                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                                        {testimonial.avatar.fallback}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-foreground truncate">
                                        {testimonial.name}
                                    </p>
                                    <p className="text-sm text-muted-foreground truncate">
                                        {testimonial.role}
                                    </p>
                                    <p className="text-sm text-muted-foreground truncate">
                                        {testimonial.company}
                                    </p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

