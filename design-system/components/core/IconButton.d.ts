import * as React from "react";

/** Square icon-only control. */
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Lucide name, or a ReactNode */
  icon: string | React.ReactNode;
  /** required accessible label */
  label: string;
  variant?: "ghost" | "outline" | "solid" | "inverse";
  size?: "sm" | "md" | "lg";
  round?: boolean;
  disabled?: boolean;
}
export declare function IconButton(props: IconButtonProps): JSX.Element;
