import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk, VT323 } from "next/font/google";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display-face",
  weight: ["500", "700"],
});
const code = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code" });
const retro = VT323({ subsets: ["latin"], variable: "--font-retro-face", weight: "400" });

export const metadata: Metadata = {
  title: "Tamara Salinas · Frontend Developer",
  description:
    "Frontend developer en Chile. TypeScript, React, Next.js y Vue 3: micro-frontends, autenticación y arquitectura a escala.",
  openGraph: {
    title: "Tamara Salinas · Frontend Developer",
    description: "TypeScript, React, Next.js y Vue 3. Micro-frontends, SSO y arquitectura a escala.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${body.variable} ${display.variable} ${code.variable} ${retro.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
