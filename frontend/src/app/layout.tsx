import type { Metadata } from "next";
import "@fontsource/montserrat/300.css";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { IntroProvider } from "@/components/providers/IntroProvider";
import { Header } from "@/components/layout/Header";
import { ScratchCardModal } from "@/components/modals/ScratchCardModal";
import { IntroEnvelope } from "@/components/modals/IntroEnvelope";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOÉRÉ — Independent Luxury Perfume House",
  description:
    "For Every Vision of You. Original small-batch extraits de parfum crafted with architectural elegance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#08251D] text-[#D8C19A] selection:bg-[#B78B45]/30 selection:text-[#D8C19A]">
        <SmoothScrollProvider>
          <IntroProvider>
            <IntroEnvelope />
            <Header />
            <main>{children}</main>
            <ScratchCardModal />
          </IntroProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
