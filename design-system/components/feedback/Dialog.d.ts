import * as React from "react";

/** Modal overlay with scrim. */
export interface DialogProps {
  open?: boolean;
  title?: string;
  description?: string;
  onClose?: () => void;
  footer?: React.ReactNode;
  width?: number;
  children?: React.ReactNode;
}
export declare function Dialog(props: DialogProps): JSX.Element | null;
