import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/navigation";

export const metadata: Metadata = {
  title: "ElectoData Analytics | INF 232 EC2",
  description: "Plateforme professionnelle de collecte et d'analyse descriptive des données électorales."
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr" data-theme="corporate" suppressHydrationWarning>
      <body>
        <Navigation />
        <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </body>
    </html>
  );
}
