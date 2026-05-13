import type { Metadata } from 'next';
import '../styles/globals.css';
import { LangProvider } from '../components/LangContext';
import Cursor from '../components/Cursor';
import BurgundyLine from '../components/BurgundyLine';
import ScrollReveal from '../components/ScrollReveal';

export const metadata: Metadata = {
  title: 'INEY — Denis Matlakh',
  description: 'Visual strategy, short-form video and AI-production. Portfolio of Denis Matlakh.',
  keywords: ['visual strategy', 'reels', 'AI production', 'short-form video', 'content system'],
  openGraph: {
    title: 'INEY — Denis Matlakh',
    description: 'Visual strategy, short-form video and AI-production.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,200;9..40,300;9..40,400;9..40,500&family=Unbounded:wght@200;300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LangProvider>
          <Cursor />
          <BurgundyLine />
          <ScrollReveal />
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
