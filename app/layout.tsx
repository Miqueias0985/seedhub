import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";
export const metadata: Metadata = { title: "Seedhub", description: "A calm operating system for modern agencies." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body><AppProviders>{children}</AppProviders></body></html>; }
