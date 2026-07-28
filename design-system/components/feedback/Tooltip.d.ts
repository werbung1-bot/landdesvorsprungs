import * as React from "react";

/** Hover/focus label on ink. */
export interface TooltipProps {
  label: string;
  placement?: "top" | "bottom" | "left" | "right";
  children: React.ReactNode;
}
export declare function Tooltip(props: TooltipProps): JSX.Element;
