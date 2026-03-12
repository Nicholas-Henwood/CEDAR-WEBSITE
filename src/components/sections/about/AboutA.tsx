"use client";

import * as React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export type AboutIntroSplitAProps = {
    title: string;
    paragraphs: string[];
    image: { src: string; alt: string };
    primaryCta?: { label: string; href: string };
};

export function AboutIntroSplitA({
    title,
    paragraphs,
    image,
    primaryCta,
}: AboutIntroSplitAProps) {
    const safeParagraphs = React.useMemo(
        () => (Array.isArray(paragraphs) ? paragraphs.filter(Boolean) : []),
        [paragraphs]
    );

    return (
        <section className="py-16 md:py-24">
            <div className="mx-auto max-w-6xl px-4">
                <div className="grid items-center gap-10 md:grid-cols-2">
                    {/* Left: copy */}
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                            {title}
                        </h1>

                        <div className="mt-5 space-y-4">
                            {safeParagraphs.map((p, idx) => (
                                <p key={idx} className="text-base leading-relaxed text-muted-foreground">
                                    {p}
                                </p>
                            ))}
                        </div>

                        {primaryCta ? (
                            <div className="mt-8">
                                <Button asChild>
                                    <Link href={primaryCta.href}>{primaryCta.label}</Link>
                                </Button>
                            </div>
                        ) : null}
                    </div>

                    {/* Right: image card */}
                    <Card className="overflow-hidden">
                        <CardContent className="p-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="h-72 w-full object-cover sm:h-80 md:h-[420px]"
                                loading="lazy"
                            />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}