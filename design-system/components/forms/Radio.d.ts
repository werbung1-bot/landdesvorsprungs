import * as React from "react";

/** One exclusive option. */
export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
  checked?: boolean;
  name?: string;
}
export declare function Radio(props: RadioProps): JSX.Element;
