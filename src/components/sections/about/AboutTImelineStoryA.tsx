"use client";

import * as React from "react";

export type TimelineStoryAProps = {
    title: string;
    subtitle?: string;
    milestones: {
        year: string;
        title: string;
        description: string;
    }[];
};

export function TimelineStoryA({
    title,
    subtitle,
    milestones,
}: TimelineStoryAProps) {
    const safeMilestones = React.useMemo(
        () =>
            Array.isArray(milestones)
                ? milestones.filter((m) => m?.year && m?.title && m?.description)
                : [],
        [milestones]
    );

    return (
        <section className="py-16 md:py-24">
            <div className="mx-auto max-w-6xl px-4">
                <div className="mx-auto max-w-2xl">
                    <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        {title}
                    </h2>
                    {subtitle ? (
                        <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>
                    ) : null}
                </div>

                <div className="mt-10">
                    <ol className="relative space-y-8 pl-6">
                        {/* vertical line */}
                        <span
                            aria-hidden="true"
                            className="absolute left-[11px] top-0 h-full w-px bg-border"
                        />

                        {safeMilestones.map((m, idx) => (
                            <li key={`${m.year}-${m.title}-${idx}`} className="relative">
                                {/* dot */}
                                <span
                                    aria-hidden="true"
                                    className="absolute left-[5px] top-2 h-3 w-3 rounded-full border border-border bg-background "
                                />

                                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-6">
                                    <div className="shrink-0">
                                        <div className="inline-flex rounded-md border bg-muted px-4 py-1 text-xs font-medium text-foreground">
                                            {m.year}
                                        </div>
                                    </div>

                                    <div className="min-w-0">
                                        <div className="text-sm font-semibold">{m.title}</div>
                                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                            {m.description}
                                        </p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}