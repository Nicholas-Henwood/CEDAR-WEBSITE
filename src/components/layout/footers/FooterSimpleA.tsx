"use client";

import * as React from "react";
import Link from "next/link";

export interface FooterSimpleAProps {
    brand: string;
    description?: string;
    columns: {
        title: string;
        links: { label: string; href: string }[];
    }[];
    legalLinks: { label: string; href: string }[];
}

export const footerSimpleADefaults: FooterSimpleAProps = {
    brand: "Brand",
    description: "A short description of your product or company.",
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
    legalLinks: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
    ],
};

function getCurrentYear() {
    return new Date().getFullYear();
}

export function FooterSimpleA({
    brand,
    description,
    columns,
    legalLinks,
}: FooterSimpleAProps) {
    const year = React.useMemo(() => getCurrentYear(), []);

    return (
        <footer className="border-t">
            <div className="mx-auto max-w-6xl px-4 py-10">
                {/* Top */}
                <div className="grid gap-10 md:grid-cols-12">
                    <div className="md:col-span-4">
                        <div className="text-sm font-semibold tracking-tight">{brand}</div>
                        {description ? (
                            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                                {description}
                            </p>
                        ) : null}
                    </div>

                    <div className="md:col-span-8">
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
                                    <div className="text-sm font-medium">{col.title}</div>
                                    <ul className="mt-3 space-y-2">
                                        {col.links.map((link) => (
                                            <li key={`${col.title}-${link.label}-${link.href}`}>
                                                <Link
                                                    href={link.href}
                                                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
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
                </div>

                {/* Bottom */}
                <div className="mt-10 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-xs text-muted-foreground">
                        © {year} {brand}. All rights reserved.
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {legalLinks.map((l) => (
                            <Link
                                key={`${l.label}-${l.href}`}
                                href={l.href}
                                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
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
