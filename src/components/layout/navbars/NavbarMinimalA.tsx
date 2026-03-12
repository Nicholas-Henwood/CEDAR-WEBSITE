"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { GenericNavbarProps } from "./Navbar";

function isActivePath(pathname: string, href: string): boolean {
    if (!href) return false;
    // In-page anchors shouldn't be treated as active routes.
    if (href.startsWith("#")) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
}

export function NavbarMinimalA({
    brand,
    links,
    primaryCta,
}: GenericNavbarProps): React.ReactElement {
    const pathname = usePathname();
    const [open, setOpen] = React.useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Left: Brand */}
                <div className="flex items-center gap-2">
                    <Link
                        href={brand.href}
                        className="text-sm font-semibold tracking-tight hover:opacity-90 sm:text-base"
                        aria-label={brand.name}
                    >
                        {brand.name}
                    </Link>
                </div>

                {/* Right: Desktop nav */}
                <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
                    <div className="flex items-center gap-1">
                        {links.map((l) => {
                            const active = isActivePath(pathname, l.href);
                            return (
                                <Link
                                    key={`${l.label}-${l.href}`}
                                    href={l.href}
                                    className={[
                                        "rounded-md px-3 py-2 text-sm transition-colors",
                                        "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                                        active ? "text-foreground bg-muted/50" : "",
                                    ].join(" ")}
                                >
                                    {l.label}
                                </Link>
                            );
                        })}
                    </div>

                    {primaryCta ? (
                        <div className="ml-2">
                            <Button asChild>
                                <Link href={primaryCta.href}>{primaryCta.label}</Link>
                            </Button>
                        </div>
                    ) : null}
                </nav>

                {/* Mobile: Sheet */}
                <div className="md:hidden">
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <Button
                                variant="outline"
                                size="sm"
                                aria-label="Open menu"
                                className="h-9 px-3"
                            >
                                Menu
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[320px] sm:w-[360px]">
                            <SheetHeader>
                                <SheetTitle className="text-left">
                                    <Link
                                        href={brand.href}
                                        className="text-base font-semibold tracking-tight"
                                        onClick={() => setOpen(false)}
                                    >
                                        {brand.name}
                                    </Link>
                                </SheetTitle>
                            </SheetHeader>

                            <div className="mt-6 flex flex-col gap-1">
                                {links.map((l) => (
                                    <Link
                                        key={`${l.label}-${l.href}`}
                                        href={l.href}
                                        className="rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted/60"
                                        onClick={() => setOpen(false)}
                                    >
                                        {l.label}
                                    </Link>
                                ))}
                            </div>

                            {primaryCta ? (
                                <div className="mt-6">
                                    <Button asChild className="w-full">
                                        <Link href={primaryCta.href} onClick={() => setOpen(false)}>
                                            {primaryCta.label}
                                        </Link>
                                    </Button>
                                </div>
                            ) : null}
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
