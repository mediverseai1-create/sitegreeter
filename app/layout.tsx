import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SiteGreeter: the AI revenue engine for inbound pipeline", template: "%s | SiteGreeter" },
  description: "SiteGreeter analyzes every visitor, predicts buying intent and automates the path from first visit to qualified meeting.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
