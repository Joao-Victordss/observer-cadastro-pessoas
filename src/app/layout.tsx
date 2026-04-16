import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Observer - Cadastro de Pessoas",
  description: "Exemplo simples do padrão Observer com Next.js.",
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
