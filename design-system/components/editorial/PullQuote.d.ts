import * as React from "react";

/** Long-form pull quote with rot rule. */
export interface PullQuoteProps {
  quote: string;
  attribution?: string;
  role?: string;
  tone?: "light" | "dark";
}
export declare function PullQuote(props: PullQuoteProps): JSX.Element;
