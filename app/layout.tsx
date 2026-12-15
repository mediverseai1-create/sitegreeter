import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SiteGreeter — the AI greeter agent for your website", template: "%s | SiteGreeter" },
  description: "SiteGreeter's agent Gia welcomes, qualifies and books inbound buyers 24/7.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
