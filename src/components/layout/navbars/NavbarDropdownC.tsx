"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { GenericNavbarProps } from "./Navbar";

export type NavbarWithDropdownCProps = {
    brand: { name: string; href: string };

    primaryCta?: { label: string; href: string };
};

function isActivePath(pathname: string, href?: string) {
    if (!href) return false;
    const cleanHref = href.split("#")[0] || "/";
    if (cleanHref === "/") return pathname === "/";
    return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
}

function hasActiveChild(
    pathname: string,
    children?: { label: string; href: string }[]
) {
    if (!children?.length) return false;
    return children.some((c) => isActivePath(pathname, c.href));
}

export function NavbarWithDropdownC({
    brand,
    links,
    primaryCta,
}: GenericNavbarProps) {
    const pathname = usePathname();
    const [mobileOpenGroups, setMobileOpenGroups] = React.useState<
        Record<string, boolean>
    >({});

    const toggleMobileGroup = (label: string) => {
        setMobileOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
                {/* Left: brand */}
                <div className="flex items-center">
                    <Link
                        href={brand.href}
                        className="text-sm font-semibold tracking-tight text-foreground"
                    >
                        {brand.name}
                    </Link>
                </div>

                {/* Center: desktop links */}
                <nav className="hidden flex-1 items-center justify-center gap-6 md:flex">
                    {links.map((link) => {
                        const isDropdown = !!link.children?.length;
                        const active = isDropdown
                            ? hasActiveChild(pathname, link.children)
                            : isActivePath(pathname, link.href);

                        if (!isDropdown) {
                            return (
                                <Link
                                    key={`${link.label}-${link.href ?? "nolink"}`}
                                    href={link.href ?? "#"}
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
                        }

                        return (
                            <DropdownMenu key={link.label}>
                                <DropdownMenuTrigger asChild>
                                    <button
                                        type="button"
                                        className={[
                                            "inline-flex items-center gap-1 text-sm font-medium transition-colors outline-none",
                                            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                                            active
                                                ? "text-foreground"
                                                : "text-muted-foreground hover:text-foreground",
                                        ].join(" ")}
                                        aria-label={link.label}
                                    >
                                        {link.label}
                                        <ChevronDown className="h-4 w-4" aria-hidden="false" />
                                    </button>
                                </DropdownMenuTrigger>

                                <DropdownMenuContent align="center">
                                    {link.children!.map((child) => {
                                        const childActive = isActivePath(pathname, child.href);
                                        return (
                                            <DropdownMenuItem asChild key={`${child.label}-${child.href}`}>
                                                <Link
                                                    href={child.href}
                                                    className={[
                                                        "cursor-pointer",
                                                        childActive ? "font-medium" : "",
                                                    ].join(" ")}
                                                >
                                                    {child.label}
                                                </Link>
                                            </DropdownMenuItem>
                                        );
                                    })}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        );
                    })}
                </nav>

                {/* Right: desktop CTA */}
                <div className="hidden flex-1 justify-end md:flex">
                    {primaryCta ? (
                        <Button asChild>
                            <Link href={primaryCta.href}>{primaryCta.label}</Link>
                        </Button>
                    ) : null}
                </div>

                {/* Mobile: sheet */}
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
                                    const isDropdown = !!link.children?.length;

                                    if (!isDropdown) {
                                        const active = isActivePath(pathname, link.href);
                                        return (
                                            <SheetClose asChild key={`${link.label}-${link.href ?? "nolink"}`}>
                                                <Link
                                                    href={link.href ?? "#"}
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
                                    }

                                    const expanded = !!mobileOpenGroups[link.label];
                                    const groupActive = hasActiveChild(pathname, link.children);

                                    return (
                                        <div key={link.label} className="rounded-md border">
                                            <button
                                                type="button"
                                                onClick={() => toggleMobileGroup(link.label)}
                                                className={[
                                                    "flex w-full items-center justify-between px-3 py-2 text-left text-sm font-medium transition-colors",
                                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                                                    groupActive
                                                        ? "text-foreground"
                                                        : "text-muted-foreground hover:text-foreground",
                                                ].join(" ")}
                                                aria-expanded={expanded}
                                                aria-controls={`mobile-group-${link.label}`}
                                            >
                                                <span>{link.label}</span>
                                                <ChevronDown
                                                    className={[
                                                        "h-4 w-4 transition-transform",
                                                        expanded ? "rotate-180" : "rotate-0",
                                                    ].join(" ")}
                                                    aria-hidden="true"
                                                />
                                            </button>

                                            <div
                                                id={`mobile-group-${link.label}`}
                                                className={expanded ? "pb-2" : "hidden"}
                                            >
                                                <div className="flex flex-col gap-1 px-2">
                                                    {link.children!.map((child) => {
                                                        const childActive = isActivePath(pathname, child.href);
                                                        return (
                                                            <SheetClose asChild key={`${child.label}-${child.href}`}>
                                                                <Link
                                                                    href={child.href}
                                                                    className={[
                                                                        "rounded-md px-3 py-2 text-sm transition-colors",
                                                                        childActive
                                                                            ? "bg-muted text-foreground"
                                                                            : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                                                    ].join(" ")}
                                                                >
                                                                    {child.label}
                                                                </Link>
                                                            </SheetClose>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </div>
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