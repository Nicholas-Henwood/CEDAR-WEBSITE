"use client";

import * as React from "react";

import { NavbarCenteredB } from "@/components/layout/navbars/NavbarCenteredB";
import { NavbarMinimalA } from "@/components/layout/navbars/NavbarMinimalA";
import { NavbarWithDropdownC } from "./NavbarDropdownC";
import { NavbarTransparentHeroD } from "./NavbarOverlayHeroD";

export type GenericNavbarProps = {
  brand: { name: string; href: string };
  links: {
    label: string;
    href: string;
    children?: { label: string; href: string }[];
  }[];
  primaryCta?: { label: string; href: string };
  variant?: "light" | "dark";
};


type NavbarVariant = {
  name: string;
  component: (props: GenericNavbarProps) => React.ReactElement;
};

const availableNavbars: NavbarVariant[] = [
  { name: "Minimal A", component: NavbarMinimalA },
  { name: "Centered B", component: NavbarCenteredB },
  { name: "Dropdown C", component: NavbarWithDropdownC },
  { name: "Overlay Hero D", component: NavbarTransparentHeroD },
];

type NavbarProps = {
  config: GenericNavbarProps;
};

export function Navbar({ config }: NavbarProps): React.ReactElement {
  const [selectedNavbarName, setSelectedNavbarName] = React.useState<string>(
    availableNavbars[0].name,
  );

  const SelectedNavbar = React.useMemo(() => {
    return (
      availableNavbars.find((variant) => variant.name === selectedNavbarName)
        ?.component ?? availableNavbars[0].component
    );
  }, [selectedNavbarName]);

  return (
    <>
      <div className="border-b border-border/60 bg-background">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-end px-4 sm:px-6 lg:px-8">
          <label
            htmlFor="navbar-variant"
            className="mr-2 text-xs font-medium text-muted-foreground"
          >
            Navbar
          </label>
          <select
            id="navbar-variant"
            value={selectedNavbarName}
            onChange={(event) => setSelectedNavbarName(event.target.value)}
            className="h-8 rounded-md border border-input bg-background px-2 text-xs"
          >
            {availableNavbars.map((variant) => (
              <option key={variant.name} value={variant.name}>
                {variant.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <SelectedNavbar {...config} />
    </>
  );
}
