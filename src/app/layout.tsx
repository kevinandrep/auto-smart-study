import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/pods/theme/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tema | Aprende paso a paso",
  description:
    "Un espacio para aprender Matemática y Comunicación de secundaria, con explicaciones paso a paso y práctica a tu ritmo.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-PE" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
