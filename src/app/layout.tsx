import type { Metadata } from "next";
import { DM_Sans, Sora } from "next/font/google";
import { ScrollFx } from "@/components/Fx";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Henrique Foto e Vídeo | Estúdio audiovisual",
  description:
    "Foto e vídeo espontâneos, que eternizam a sua história. Retratos, cinema, estúdio e eventos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${dmSans.variable}`}>
      <body className="min-h-screen antialiased">
        <ScrollFx />
        {children}
      </body>
    </html>
  );
}
