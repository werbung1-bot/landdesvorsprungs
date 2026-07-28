import * as React from "react";

/** Single report figure. */
export interface StatBlockProps {
  value: string | number;
  unit?: string;
  label: string;
  source?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
}
export declare function StatBlock(props: StatBlockProps): JSX.Element;
