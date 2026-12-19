import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/styles/base.css';
import '@/styles/landing.css';

export const metadata: Metadata = {
  title: 'Casa São Domingos Sávio | Doações',
  description:
    'Escolha um valor, deixe seu nome e transforme sua doação em um tijolo do mural solidário da Casa São Domingos Sávio.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
