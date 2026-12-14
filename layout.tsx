import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "BETIQ — Sports Betting Intelligence",
  description: "Research, evaluate and track football and NBA betting selections."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
