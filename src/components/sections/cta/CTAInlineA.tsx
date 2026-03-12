import * as React from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export type CTAInlineAProps = {
    title: string;
    subtitle?: string;
    primaryCta: {
        label: string;
        href: string;
    };
};

export const ctaInlineADefaults: CTAInlineAProps = {
    title: "Ready to get started?",
    subtitle: "Book a quick call and we’ll help you choose the right next step.",
    primaryCta: {
        label: "Book a call",
        href: "/contact",
    },
};

export function CTAInlineA({
    title,
    subtitle,
    primaryCta,
}: CTAInlineAProps): React.ReactElement {
    return (
        <Card className="border border-border/60 bg-background">
            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                    <h3 className="text-balance text-lg font-semibold leading-tight sm:text-xl">
                        {title}
                    </h3>
                    {subtitle ? (
                        <p className="mt-2 max-w-prose text-pretty text-sm text-muted-foreground sm:text-base">
                            {subtitle}
                        </p>
                    ) : null}
                </div>

                <div className="shrink-0">
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={primaryCta.href}>{primaryCta.label}</Link>
                    </Button>
                </div>
            </div>
        </Card>
    );
}