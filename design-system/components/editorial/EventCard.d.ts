import * as React from "react";

/** Netzwerk event with date plate. */
export interface EventCardProps {
  day: string | number;
  month: string;
  title: string;
  format?: "Roundtable" | "Digital" | "Lunch" | "Abend-Event" | string;
  city?: string;
  time?: string;
  seats?: string;
  status?: "open" | "full";
  onRegister?: () => void;
}
export declare function EventCard(props: EventCardProps): JSX.Element;
