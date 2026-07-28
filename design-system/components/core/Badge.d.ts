import * as React from "react";

/** Small mono uppercase status/label marker. */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "accent" | "accentSoft" | "data" | "success" | "warning" | "inverse";
  shape?: "square" | "pill";
  uppercase?: boolean;
  children?: React.ReactNode;
}
export declare function Badge(props: BadgeProps): JSX.Element;
