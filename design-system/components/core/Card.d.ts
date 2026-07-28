import * as React from "react";

/** Generic surface container. */
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  tone?: "default" | "sunken" | "inverse" | "accent" | "outline";
  padding?: string;
  /** adds hover lift + shadow-3 */
  interactive?: boolean;
  as?: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
}
export declare function Card(props: CardProps): JSX.Element;
