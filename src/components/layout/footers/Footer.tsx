"use client";

import * as React from "react";

import {
  FooterSimpleA,
  footerSimpleADefaults,
} from "./FooterSimpleA";
import { FooterDarkB, footerDarkBDefaults } from "./FooterDarkB";
import { FooterMegaC, footerMegaCDefaults } from "./FooterMegaC";

type FooterVariant = {
  name: string;
  render: () => React.ReactElement;
};

const availableFooters: FooterVariant[] = [
  {
    name: "Simple Footer A",
    render: () => <FooterSimpleA {...footerSimpleADefaults} />,
  },
  {
    name: "Dark Footer B",
    render: () => <FooterDarkB {...footerDarkBDefaults} />,
  },
  {
    name: "Mega Footer C",
    render: () => <FooterMegaC {...footerMegaCDefaults} />,
  }
];

export default function Footer(): React.ReactElement {
  const [selectedFooterName, setSelectedFooterName] = React.useState<string>(
    availableFooters[0].name,
  );

  const SelectedFooter = React.useMemo(() => {
    return (
      availableFooters.find((variant) => variant.name === selectedFooterName)
        ?.render ?? availableFooters[0].render
    );
  }, [selectedFooterName]);

  return (
    <>
      <div className="border-y border-border/60 bg-background">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-end px-4 sm:px-6 lg:px-8">
          <label
            htmlFor="footer-variant"
            className="mr-2 text-xs font-medium text-muted-foreground"
          >
            Footer
          </label>
          <select
            id="footer-variant"
            value={selectedFooterName}
            onChange={(event) => setSelectedFooterName(event.target.value)}
            className="h-8 rounded-md border border-input bg-background px-2 text-xs"
          >
            {availableFooters.map((variant) => (
              <option key={variant.name} value={variant.name}>
                {variant.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <SelectedFooter />
    </>
  );
}
