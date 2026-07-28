import * as React from "react";

/**
 * Single-line text field.
 * @startingPoint section="Forms" subtitle="Inputs, select, checkbox, radio, switch" viewport="700x340"
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  /** replaces hint and turns the field rot */
  error?: string;
  required?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}
export declare function Input(props: InputProps): JSX.Element;
