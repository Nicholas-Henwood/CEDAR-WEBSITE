"use client";

import * as React from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export type TeamGridAProps = {
    title: string;
    subtitle?: string;
    members: {
        name: string;
        role: string;
        bio?: string;
        image: { src: string; alt: string };
    }[];
};

function initials(name: string) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "?";
    const first = parts[0]?.[0] ?? "";
    const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
    return (first + last).toUpperCase();
}

export function TeamGridA({ title, subtitle, members }: TeamGridAProps) {
    const safeMembers = React.useMemo(
        () =>
            Array.isArray(members)
                ? members.filter((m) => m?.name && m?.role && m?.image?.src)
                : [],
        [members]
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

                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {safeMembers.map((m) => (
                        <Card key={m.name} className="h-full">
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    <Avatar className="h-12 w-12">
                                        <AvatarImage src={m.image.src} alt={m.image.alt} />
                                        <AvatarFallback>{initials(m.name)}</AvatarFallback>
                                    </Avatar>

                                    <div className="min-w-0">
                                        <div className="truncate text-sm font-semibold">
                                            {m.name}
                                        </div>
                                        <div className="mt-0.5 text-sm text-muted-foreground">
                                            {m.role}
                                        </div>
                                    </div>
                                </div>

                                {m.bio ? (
                                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                                        {m.bio}
                                    </p>
                                ) : null}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}