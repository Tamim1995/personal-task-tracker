import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "../lib/LanguageProvider";

export const metadata: Metadata = {
  title: "Daymark — Personal task tracker",
  description: "A calm, focused space to keep your day moving.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr"><body><LanguageProvider>{children}</LanguageProvider></body></html>;
}
