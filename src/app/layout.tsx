import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "NEWWORLDCHATCHAT - The Future of Digital Ecosystems",
  description: "A new-generation digital ecosystem combining communication, wallet, smart operations, community, growth, and opportunities — all in one platform.",
  keywords: ["NEWWORLDCHAT", "Digital Ecosystem", "Wallet", "Community", "Communication", "Platform", "Growth"],
  authors: [{ name: "NEWWORLDCHAT Team" }],
  icons: {
    icon: "/images/logo.png",
  },
  openGraph: {
    title: "NEWWORLDCHATCHAT - The Future of Digital Ecosystems",
    description: "A new-generation digital ecosystem combining communication, wallet, smart operations, community, growth, and opportunities — all in one platform.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEWWORLDCHATCHAT - The Future of Digital Ecosystems",
    description: "A new-generation digital ecosystem combining communication, wallet, smart operations, community, growth, and opportunities — all in one platform.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
