import * as React from "react";

/**
 * „Der Vorsprung-Brief" signup block.
 * @startingPoint section="Editorial" subtitle="Newsletter signup block, dark and light" viewport="700x380"
 */
export interface NewsletterSignupProps {
  kicker?: string;
  title?: string;
  description?: string;
  tone?: "dark" | "light";
  submitted?: boolean;
  onSubmit?: (email: string) => void;
}
export declare function NewsletterSignup(props: NewsletterSignupProps): JSX.Element;
