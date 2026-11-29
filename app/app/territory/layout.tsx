import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Check Your HVAC Service Area | ResponseHVAC",
  description: "Check whether ResponseHVAC can serve your HVAC team's ZIP codes and start a five-day trial.",
  alternates: { canonical: "/territory" },
  openGraph: { title: "Check Your HVAC Service Area | ResponseHVAC", description: "Check whether ResponseHVAC can serve your HVAC team's ZIP codes and start a five-day trial.", url: "https://responsehvac.com/territory", siteName: "ResponseHVAC", type: "website" },
};

export default function TerritoryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
