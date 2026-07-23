import type { Metadata } from "next";
import { Oswald, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  weight: ["400", "500", "600", "700"],
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-barlow",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://sgllantas.vercel.app"
  ),
  title: "SG Llantas | Llantas y Baterías Multimarca — Carro, Moto, Camión y Agrícola",
  description:
    "Distribuidor multimarca de llantas para carro, moto, camión y maquinaria agrícola. Baterías multimarca y próximamente autopartes. Todo tu vehículo, una sola parada. Cotiza por WhatsApp.",
  keywords: [
    "llantas",
    "baterías",
    "llantas carro",
    "llantas moto",
    "llantas camión",
    "llantas agrícolas",
    "autopartes",
    "SG Llantas",
  ],
  openGraph: {
    title: "SG Llantas | Todo tu vehículo. Toda tu fuerza.",
    description:
      "Llantas, baterías y repuestos multimarca para carro, moto, camión y campo. Cotiza por WhatsApp.",
    type: "website",
    locale: "es_CO",
    images: [
      {
        url: "/images/logo.jpeg",
        width: 1024,
        height: 1024,
        alt: "SG Llantas — logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${oswald.variable} ${barlow.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
