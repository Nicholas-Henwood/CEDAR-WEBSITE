"use client";

import * as React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type FooterDarkBProps = {
    brand: string;
    tagline?: string;
    columns: {
        title: string;
        links: { label: string; href: string }[];
    }[];
    newsletter?: {
        title: string;
        description?: string;
        buttonLabel: string;
    };
    legalLinks: { label: string; href: string }[];
};

export const footerDarkBDefaults: FooterDarkBProps = {
    brand: "Brand",
    tagline: "A short tagline that reinforces trust and clarity.",
    columns: [
        {
            title: "Product",
            links: [
                { label: "Features", href: "/#features" },
                { label: "Pricing", href: "/#pricing" },
                { label: "FAQ", href: "/#faq" },
            ],
        },
        {
            title: "Company",
            links: [
                { label: "About", href: "/#about" },
                { label: "Contact", href: "/#contact" },
            ],
        },
        {
            title: "Resources",
            links: [
                { label: "Blog", href: "/blog" },
                { label: "Support", href: "/support" },
            ],
        },
    ],
    newsletter: {
        title: "Newsletter",
        description: "Occasional updates. No spam.",
        buttonLabel: "Subscribe",
    },
    legalLinks: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
    ],
};

function getCurrentYear() {
    return new Date().getFullYear();
}

export function FooterDarkB({
    brand,
    tagline,
    columns,
    newsletter,
    legalLinks,
}: FooterDarkBProps) {
    const year = React.useMemo(() => getCurrentYear(), []);

    return (
        <footer className="bg-slate-950 text-white">
            <div className="mx-auto max-w-6xl px-4 py-12">
                {/* Top grid */}
                <div className="grid gap-10 lg:grid-cols-12">
                    {/* Left: brand */}
                    <div className="lg:col-span-3">
                        <div className="text-sm font-semibold tracking-tight">{brand}</div>
                        {tagline ? (
                            <p className="mt-3 max-w-sm text-sm text-white/70">{tagline}</p>
                        ) : null}
                    </div>

                    {/* Middle: columns */}
                    <div className="lg:col-span-6">
                        <div
                            className={[
                                "grid gap-8",
                                columns.length <= 2
                                    ? "sm:grid-cols-2"
                                    : "sm:grid-cols-3",
                            ].join(" ")}
                        >
                            {columns.map((col) => (
                                <div key={col.title} className="min-w-0">
                                    <div className="text-sm font-medium text-white/90">
                                        {col.title}
                                    </div>
                                    <ul className="mt-3 space-y-2">
                                        {col.links.map((link) => (
                                            <li key={`${col.title}-${link.label}-${link.href}`}>
                                                <Link
                                                    href={link.href}
                                                    className="text-sm text-white/70 transition-colors hover:text-white"
                                                >
                                                    {link.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: newsletter */}
                    <div className="lg:col-span-3">
                        {newsletter ? (
                            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                                <div className="text-sm font-medium text-white/90">
                                    {newsletter.title}
                                </div>
                                {newsletter.description ? (
                                    <p className="mt-2 text-sm text-white/70">
                                        {newsletter.description}
                                    </p>
                                ) : null}

                                <form
                                    className="mt-4 flex flex-col gap-2 sm:flex-row"
                                    onSubmit={(e) => e.preventDefault()}
                                >
                                    <Input
                                        type="email"
                                        placeholder=""
                                        aria-label="Email"
                                        className="bg-white/10 text-white placeholder:text-white/40"
                                    />
                                    <Button type="submit">{newsletter.buttonLabel}</Button>
                                </form>
                            </div>
                        ) : null}
                    </div>
                </div>

                {/* Bottom legal row */}
                <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-xs text-white/60">
                        © {year} {brand}. All rights reserved.
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {legalLinks.map((l) => (
                            <Link
                                key={`${l.label}-${l.href}`}
                                href={l.href}
                                className="text-xs text-white/60 transition-colors hover:text-white"
                            >
                                {l.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}