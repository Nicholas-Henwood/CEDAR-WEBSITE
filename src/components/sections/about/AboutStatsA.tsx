"use client";

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";

export type StatsCredibilityAProps = {
    title: string;
    stats: {
        value: string;
        label: string;
    }[];
};

export function StatsCredibilityA({ title, stats }: StatsCredibilityAProps) {
    const safeStats = React.useMemo(
        () =>
            Array.isArray(stats)
                ? stats.filter((s) => s?.value && s?.label)
                : [],
        [stats]
    );

    return (
        <section className="py-16 md:py-24">
            <div className="mx-auto max-w-6xl px-4">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        {title}
                    </h2>
                </div>

                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {safeStats.map((stat) => (
                        <Card key={`${stat.value}-${stat.label}`} className="h-full">
                            <CardContent className="p-6 text-center">
                                <div className="text-4xl font-semibold tracking-tight sm:text-5xl">
                                    {stat.value}
                                </div>
                                <div className="mt-2 text-sm font-medium text-muted-foreground">
                                    {stat.label}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}