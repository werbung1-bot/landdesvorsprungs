import * as React from "react";

/**
 * Section switcher.
 * @startingPoint section="Navigation" subtitle="Underline tabs, pill tabs, breadcrumb" viewport="700x200"
 */
export interface TabItem { value: string; label: string; count?: number }
export interface TabsProps {
  items: (TabItem | string)[];
  value?: string;
  onChange?: (value: string) => void;
  variant?: "underline" | "pill";
}
export declare function Tabs(props: TabsProps): JSX.Element;
