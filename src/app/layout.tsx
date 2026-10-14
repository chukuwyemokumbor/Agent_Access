import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/data/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} | Property agents in Benin City`,
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={sans.variable}>
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
