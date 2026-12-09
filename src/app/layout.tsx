import type { Metadata } from "next";
import { Albert_Sans, Archivo_Narrow } from "next/font/google";
import "./globals.css";

/* the dialog's UI font */
const albert = Albert_Sans({
  variable: "--font-albert-sans",
  subsets: ["latin"],
});

/* the ask's narrow type: "Arial Narrow" comes first where it's installed (globals.css, --font-primary);
   Archivo Narrow is loaded so devices without it still get a narrow face */
const archivoNarrow = Archivo_Narrow({
  variable: "--font-archivo-narrow",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Date Night",
  description: "A day sky",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${albert.variable} ${archivoNarrow.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
