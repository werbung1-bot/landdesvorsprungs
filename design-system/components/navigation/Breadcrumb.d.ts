import * as React from "react";

/** Slash-separated trail, mono uppercase. */
export interface BreadcrumbItem { label: string; href?: string }
export interface BreadcrumbProps { items: (BreadcrumbItem | string)[] }
export declare function Breadcrumb(props: BreadcrumbProps): JSX.Element;
