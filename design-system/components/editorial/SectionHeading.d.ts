import * as React from "react";

/**
 * Section opener with rule, kicker, headline.
 * @startingPoint section="Editorial" subtitle="Section heading, article & episode cards, stats" viewport="700x380"
 */
export interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  tone?: "light" | "dark";
  /** 2px ink rule above the kicker */
  rule?: boolean;
}
export declare function SectionHeading(props: SectionHeadingProps): JSX.Element;
