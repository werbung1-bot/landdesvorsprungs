import * as React from "react";

/** Square checkbox with optional description line. */
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
  checked?: boolean;
}
export declare function Checkbox(props: CheckboxProps): JSX.Element;
