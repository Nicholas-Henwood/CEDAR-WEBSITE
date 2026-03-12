'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Link } from 'lucide-react';

interface Stat {
    label: string;
    value: string;
}

interface CTAButton {
    label: string;
    href: string;
    variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive';
}

export interface HeroCenteredBProps {
    headline: string;
    subheadline: string;
    cta: CTAButton;
    stats: Stat[];
}

export const HeroCenteredB: React.FC<HeroCenteredBProps> = ({
    headline,
    subheadline,
    cta,
    stats,
}) => {
    return (
        <section className="w-full bg-background py-16 md:py-24">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                {/* Hero Content */}
                <div className="mb-12 text-center md:mb-16">
                    <h1 className="font-sans text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
                        <span className="text-balance">{headline}</span>
                    </h1>
                    <p className="mt-4 text-lg text-muted-foreground md:text-xl">
                        <span className="text-pretty">{subheadline}</span>
                    </p>
                    <div className="mt-8">
                        <Button
                            asChild
                            size="lg"
                            variant={cta.variant || 'default'}
                            className="font-medium"
                        >
                            <Link href={cta.href}>{cta.label}</Link>
                        </Button>
                    </div>
                </div>

                {/* Stats Row */}
                <Card className="border border-border bg-card p-0">
                    <div className="grid grid-cols-1 divide-y sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center justify-center px-6 py-8 sm:px-4 lg:px-6"
                            >
                                <div className="text-3xl font-bold text-foreground md:text-4xl">
                                    {stat.value}
                                </div>
                                <div className="mt-2 text-sm text-muted-foreground md:text-base">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </section>
    );
};

