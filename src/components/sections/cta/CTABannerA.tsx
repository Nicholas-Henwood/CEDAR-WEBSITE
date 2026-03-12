'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

export interface CTABannerAProps {
    headline: string;
    copy: string;
    ctaLabel: string;
    ctaHref: string;
    ctaVariant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost',
    ctaBackgroundColor?: string;
}

export function CTABannerA({
    headline,
    copy,
    ctaLabel,
    ctaHref,
    ctaVariant = 'default',
    ctaBackgroundColor = 'slate'
}: CTABannerAProps) {
    return (
        <div className="w-full py-12 md:py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <Card className={`border-2 bg-gradient-to-r from-${"slate"}-900 to-${"slate"}-800 px-6 py-12 sm:px-10 sm:py-16`}>
                    <div className="flex flex-col items-center gap-6 sm:gap-8">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
                                {headline}
                            </h2>
                            <p className="mt-4 text-lg text-slate-100 text-pretty">
                                {copy}
                            </p>
                        </div>
                        <Button
                            asChild
                            size="lg"
                            variant={ctaVariant}
                            className="mt-2"
                        >
                            <Link href={ctaHref}>
                                {ctaLabel}
                            </Link>
                        </Button>
                    </div>
                </Card>
            </div>
        </div>
    );
}

export const ctaBannerAData: CTABannerAProps = {
    headline: 'Ready to transform your workflow?',
    copy: 'Join thousands of teams already saving time and reducing costs. Start your free trial today—no credit card required.',
    ctaLabel: 'Start free trial',
    ctaHref: '/signup',
    ctaVariant: 'default',
};
