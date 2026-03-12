"use client";

import * as React from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type MissionVisionValuesBProps = {
    title: string;
    subtitle?: string;
    blocks: {
        title: string;
        description: string;
    }[];
};

export function MissionVisionValuesB({
    title,
    subtitle,
    blocks,
}: MissionVisionValuesBProps) {
    const safeBlocks = React.useMemo(
        () => (Array.isArray(blocks) ? blocks.filter((b) => b?.title && b?.description) : []),
        [blocks]
    );

    return (
        <section className="py-16 md:py-24">
            <div className="mx-auto max-w-6xl px-4">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        {title}
                    </h2>
                    {subtitle ? (
                        <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>
                    ) : null}
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {safeBlocks.map((block) => (
                        <Card key={block.title} className="h-full">
                            <CardHeader>
                                <CardTitle className="text-base">{block.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {block.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}