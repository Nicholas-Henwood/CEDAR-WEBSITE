"use client";

import * as React from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export type FounderQuoteAProps = {
    quote: string;
    name: string;
    role: string;
    image?: { src: string; alt: string };
};

function initials(name: string) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "?";
    const first = parts[0]?.[0] ?? "";
    const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
    return (first + last).toUpperCase();
}

export function FounderQuoteA({ quote, name, role, image }: FounderQuoteAProps) {
    return (
        <section className="py-16 md:py-24">
            <div className="mx-auto max-w-6xl px-4">
                <Card>
                    <CardContent className="p-8 sm:p-10">
                        <div className="mx-auto max-w-3xl text-center">
                            <p className="text-xl font-medium leading-relaxed tracking-tight sm:text-2xl">
                                {quote}
                            </p>

                            <div className="mt-8 flex flex-col items-center gap-3">
                                {image ? (
                                    <Avatar className="h-12 w-12">
                                        <AvatarImage src={image.src} alt={image.alt} />
                                        <AvatarFallback>{initials(name)}</AvatarFallback>
                                    </Avatar>
                                ) : null}

                                <div>
                                    <div className="text-sm font-semibold">{name}</div>
                                    <div className="text-sm text-muted-foreground">{role}</div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}