import * as React from "react";

/**
 * Primary action control for Land des Vorsprungs surfaces.
 * @startingPoint section="Core" subtitle="Buttons, icon buttons, badges, tags, cards" viewport="700x300"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = Signalrot fill; secondary = ink outline that inverts on hover; ghost = quiet; inverse = on dark; link = inline text action */
  variant?: "primary" | "secondary" | "ghost" | "inverse" | "link";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  children?: React.ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;
