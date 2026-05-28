import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tasks Manager",
  description: "Gerenciador de tarefas com Next.js e Zustand",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
