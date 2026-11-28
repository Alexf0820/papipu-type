import type { ReactNode } from "react";
import { SiteDocument } from "@/components/SiteDocument";

export default function RedirectLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
