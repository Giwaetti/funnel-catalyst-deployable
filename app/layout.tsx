import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Funnel Catalyst',
  description: 'Deployable operator dashboard starter for Funnel Catalyst.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
