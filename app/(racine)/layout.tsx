import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { classeDesPolices } from '../polices';
import '../globals.css';

export const metadata: Metadata = {
  title: 'Danxomè',
};

export default function RacineLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={classeDesPolices}>
      <body>{children}</body>
    </html>
  );
}
