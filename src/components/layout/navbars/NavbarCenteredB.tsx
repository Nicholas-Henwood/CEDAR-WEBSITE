"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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



function isActivePath(pathname: string, href: string) {
    // Treat hash links as not "active" by pathname, but still allow exact match if desired.
    const cleanHref = href.split("#")[0] || "/";
    if (cleanHref === "/") return pathname === "/";
    return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
}

export function NavbarCenteredB({
    brand,
    links,
    primaryCta,
}: GenericNavbarProps) {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="mx-auto flex h-16 max-w-6xl items-center px-4">
                {/* Left: desktop nav links */}
                <nav className="hidden flex-1 items-center gap-6 md:flex">
                    {links.map((link) => {
                        const active = isActivePath(pathname, link.href);
                        return (
                            <Link
                                key={`${link.label}-${link.href}`}
                                href={link.href}
                                className={[
                                    "text-sm font-medium transition-colors",
                                    active
                                        ? "text-foreground"
                                        : "text-muted-foreground hover:text-foreground",
                                ].join(" ")}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Center: brand */}
                <div className="flex flex-1 justify-start md:flex-none md:justify-center">
                    <Link
                        href={brand.href}
                        className="text-sm font-semibold tracking-tight text-foreground"
                    >
                        {brand.name}
                    </Link>
                </div>

                {/* Right: desktop CTA */}
                <div className="hidden flex-1 justify-end md:flex">
                    {primaryCta ? (
                        <Button asChild>
                            <Link href={primaryCta.href}>{primaryCta.label}</Link>
                        </Button>
                    ) : null}
                </div>

                {/* Mobile: menu */}
                <div className="flex flex-1 justify-end md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" aria-label="Open menu">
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
                                {links.map((link) => {
                                    const active = isActivePath(pathname, link.href);
                                    return (
                                        <SheetClose asChild key={`${link.label}-${link.href}`}>
                                            <Link
                                                href={link.href}
                                                className={[
                                                    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                                    active
                                                        ? "bg-muted text-foreground"
                                                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                                ].join(" ")}
                                            >
                                                {link.label}
                                            </Link>
                                        </SheetClose>
                                    );
                                })}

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