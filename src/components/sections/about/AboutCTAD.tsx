"use client";

import * as React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export type AboutCTASectionDProps = {
    title: string;
    description?: string;
    primaryCta: { label: string; href: string };
};

export function AboutCTASectionD({
    title,
    description,
    primaryCta,
}: AboutCTASectionDProps) {
    return (
        <section className="py-16 md:py-24">
            <div className="mx-auto max-w-6xl px-4">
                <div className="rounded-2xl border bg-background p-8 sm:p-10">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            {title}
                        </h2>

                        {description ? (
                            <p className="mt-3 text-base text-muted-foreground">
                                {description}
                            </p>
                        ) : null}

                        <div className="mt-8">
                            <Button asChild>
                                <Link href={primaryCta.href}>{primaryCta.label}</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}