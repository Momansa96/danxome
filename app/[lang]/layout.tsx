import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { dictionnaire } from '@/i18n';
import { LANGUES, estLangue } from '@/i18n/config';
import { classeDesPolices } from '../polices';
import '../globals.css';

// Seules /fr/ et /en/ existent : tout autre segment est une page introuvable.
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGUES.map((lang) => ({ lang }));
}

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!estLangue(lang)) return {};
  const t = dictionnaire(lang);
  return {
    title: `${t.titre} — ${t.sousTitre}`,
    description: t.description,
    alternates: { languages: { fr: '/fr/', en: '/en/' } },
  };
}

export default async function LangueLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Params;
}) {
  const { lang } = await params;
  if (!estLangue(lang)) notFound();

  return (
    <html lang={lang} className={classeDesPolices}>
      <body>{children}</body>
    </html>
  );
}
