import * as React from "react";

/** Native select, styled like Input. */
export interface SelectOption { value: string; label: string }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  options?: (SelectOption | string)[];
}
export declare function Select(props: SelectProps): JSX.Element;
