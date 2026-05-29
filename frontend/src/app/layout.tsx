import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FESF SUS — Cadastro de Pacientes",
  description: "Item 01: FastAPI, SQLAlchemy, Next.js e Zustand",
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
