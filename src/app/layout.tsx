import { Poppins, Unbounded } from "next/font/google";
import { CalEmbedProvider } from "@/components/CalEmbedProvider";
import { Navbar } from "@/components/layout/navbar/Navbar";
import TargetCursor from "@/components/ui/TargetCursor/TargetCursor";
import { WinterOffer } from "@/components/WinterOffer/WinterOffer";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "Vektor Labs",
  description:
    "Thoughtful, fast websites and reliable solutions around how your business actually runs.",
  icons: {
    icon: { url: "/brand/favicon.png", type: "image/png" },
    apple: "/brand/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${unbounded.variable} ${poppins.variable}`}>
      <body>
        <Navbar />
        {children}
        <WinterOffer />
        <CalEmbedProvider />
        <TargetCursor />
      </body>
    </html>
  );
}
