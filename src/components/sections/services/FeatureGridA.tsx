'use client';

import React from 'react';
import { Card } from '@/components/ui/card';

export interface Feature {
    id: string;
    icon: React.ReactNode;
    title: string;
    description: string;
}

export interface FeaturesIconGridAProps {
    sectionTitle: string;
    sectionSubtitle: string;
    features: Feature[];
}

export const FeaturesIconGridA: React.FC<FeaturesIconGridAProps> = ({
    sectionTitle,
    sectionSubtitle,
    features,
}) => {
    return (
        <section className="py-16 md:py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
                        {sectionTitle}
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                        {sectionSubtitle}
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {features.map((feature) => (
                        <Card
                            key={feature.id}
                            className="p-6 md:p-8 border border-border hover:shadow-lg transition-shadow duration-300"
                        >
                            {/* Icon */}
                            <div className="mb-4 text-primary">
                                {feature.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-semibold text-foreground mb-3">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-muted-foreground leading-relaxed">
                                {feature.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Default data for preview

