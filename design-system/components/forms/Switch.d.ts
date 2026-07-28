import * as React from "react";

/** Binary toggle. */
export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  checked?: boolean;
}
export declare function Switch(props: SwitchProps): JSX.Element;
