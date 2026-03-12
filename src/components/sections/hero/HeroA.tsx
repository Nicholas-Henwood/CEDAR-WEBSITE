'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

interface CTAButton {
    label: string;
    href: string;
    variant: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
}

interface TrustIndicator {
    text: string;
}

export interface HeroSplitAProps {
    badge?: string;
    badgeVariant?: "default" | "secondary" | "destructive" | "outline";
    headline: string;
    subheadline: string;
    primaryCTA: CTAButton;
    secondaryCTA: CTAButton;
    trustIndicators: TrustIndicator[];
    imageSrc: string;
    imageAlt: string;
}

export const HeroSplitA: React.FC<HeroSplitAProps> = ({
    badge,
    badgeVariant = 'secondary',
    headline,
    subheadline,
    primaryCTA,
    secondaryCTA,
    trustIndicators,
    imageSrc,
    imageAlt,
}) => {
    if (!primaryCTA || !secondaryCTA) {
        console.log(primaryCTA, secondaryCTA);
        console.warn('HeroSplitA component requires both primaryCTA and secondaryCTA props.');
        return null;
    }
    return (
        <section className="relative w-full bg-background py-12 md:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:gap-12 lg:grid-cols-2 lg:items-center">
                    {/* Left Content */}
                    <div className="flex flex-col justify-center space-y-6 md:space-y-8">
                        {/* Badge */}
                        {badge && (
                            <div className="flex items-center">
                                <Badge variant={badgeVariant}>{badge}</Badge>
                            </div>
                        )}

                        {/* Headline */}
                        <div className="space-y-4">
                            <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-5xl">
                                {headline}
                            </h1>
                            <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
                                {subheadline}
                            </p>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                            <Button
                                asChild
                                size="lg"
                                className="w-full sm:w-auto"
                                variant={primaryCTA.variant || 'default'}
                            >
                                <Link href={primaryCTA.href}>{primaryCTA.label}</Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant={secondaryCTA.variant || 'outline'}
                                className="w-full sm:w-auto"
                            >
                                <Link href={secondaryCTA.href}>{secondaryCTA.label}</Link>
                            </Button>
                        </div>

                        {/* Trust Indicators */}
                        {trustIndicators.length > 0 && (
                            <div className="pt-4 space-y-3">
                                {trustIndicators.map((indicator, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <Check className="h-5 w-5 flex-shrink-0 text-green-600 mt-0.5" />
                                        <span className="text-sm text-muted-foreground">
                                            {indicator.text}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Image Card */}
                    <div className="flex justify-center">
                        <Card className="overflow-hidden border border-border/40 shadow-lg">
                            <div className="relative aspect-square w-full md:aspect-auto md:h-96 lg:h-[500px]">
                                <Image
                                    src={imageSrc}
                                    alt={imageAlt}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Default data object for preview/testing
export const heroSplitAData: HeroSplitAProps = {
    badge: 'Trusted by 5,000+ teams',
    badgeVariant: 'secondary',
    headline: 'Transform Your Workflow with Intelligent Automation',
    subheadline:
        'Streamline your business operations and save hours every week. Our platform integrates seamlessly with your existing tools to automate repetitive tasks and boost productivity.',
    secondaryCTA: {
        label: 'Watch Demo',
        href: '/demo',
        variant: 'outline',
    },
    primaryCTA: {
        label: 'Start Free Trial',
        href: '/signup',
        variant: "default",
    },
    trustIndicators: [
        { text: 'No credit card required. Start for free today.' },
        { text: 'Enterprise-grade security with SOC 2 compliance.' },
        { text: 'Dedicated support team available 24/7.' },
    ],
    imageSrc: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    imageAlt: 'Dashboard preview showing workflow automation',
};
