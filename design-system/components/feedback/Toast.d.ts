import * as React from "react";

/** Transient confirmation. */
export interface ToastProps {
  title: string;
  message?: string;
  tone?: "neutral" | "success" | "danger" | "info";
  onClose?: () => void;
}
export declare function Toast(props: ToastProps): JSX.Element;
