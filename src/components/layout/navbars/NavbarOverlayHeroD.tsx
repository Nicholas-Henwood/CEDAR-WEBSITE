"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { GenericNavbarProps } from "./Navbar";

export function NavbarTransparentHeroD({
    brand,
    links,
    primaryCta,
    variant = "light",
}: GenericNavbarProps & { variant?: "light" | "dark" }) {
    const isLight = variant === "light";

    const baseText = isLight ? "text-white" : "text-slate-900";
    const mutedText = isLight ? "text-white/80" : "text-slate-700";
    const hoverText = isLight ? "hover:text-white" : "hover:text-slate-900";

    // Subtle focus ring that works on both variants
    const focusRing = isLight
        ? "focus-visible:ring-white/70 focus-visible:ring-offset-transparent"
        : "focus-visible:ring-slate-900/40 focus-visible:ring-offset-background";

    return (
        // <header className="absolute inset-x-0 top-0 z-50">
        <header className="sticky top-0 z-50">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                {/* Brand */}
                <Link
                    href={brand.href}
                    className={[
                        "text-sm font-semibold tracking-tight",
                        baseText,
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                        focusRing,
                    ].join(" ")}
                >
                    {brand.name}
                </Link>

                {/* Desktop links + CTA */}
                <div className="hidden items-center gap-6 md:flex">
                    <nav className="flex items-center gap-6">
                        {links.map((link) => (
                            <Link
                                key={`${link.label}-${link.href}`}
                                href={link.href}
                                className={[
                                    "text-sm font-medium transition-colors",
                                    mutedText,
                                    hoverText,
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                                    focusRing,
                                ].join(" ")}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {primaryCta ? (
                        <Button asChild variant={isLight ? "secondary" : "default"}>
                            <Link href={primaryCta.href}>{primaryCta.label}</Link>
                        </Button>
                    ) : null}
                </div>

                {/* Mobile */}
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Open menu"
                                className={[
                                    baseText,
                                    "hover:bg-white/10",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                                    focusRing,
                                ].join(" ")}
                            >
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>

                        <SheetContent side="right" className="w-[320px] sm:w-[360px]">
                            <SheetHeader>
                                <SheetTitle>
                                    <Link
                                        href={brand.href}
                                        className="text-sm font-semibold tracking-tight"
                                    >
                                        {brand.name}
                                    </Link>
                                </SheetTitle>
                            </SheetHeader>

                            <div className="mt-6 flex flex-col gap-2">
                                {links.map((link) => (
                                    <SheetClose asChild key={`${link.label}-${link.href}`}>
                                        <Link
                                            href={link.href}
                                            className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                        >
                                            {link.label}
                                        </Link>
                                    </SheetClose>
                                ))}

                                {primaryCta ? (
                                    <div className="mt-4">
                                        <SheetClose asChild>
                                            <Button asChild className="w-full">
                                                <Link href={primaryCta.href}>{primaryCta.label}</Link>
                                            </Button>
                                        </SheetClose>
                                    </div>
                                ) : null}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}