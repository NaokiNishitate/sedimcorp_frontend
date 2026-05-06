import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { Toaster } from 'react-hot-toast';
import { LayoutWrapper } from '@/components/layout/LayoutWrapper';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'SEDIMCORP - Certificados Digitales',
    template: '%s | SEDIMCORP',
  },
  description: 'Plataforma de generación y validación de constancias y certificados digitales para profesionales.',
  keywords: ['certificados', 'constancias', 'cursos', 'SEDIMCORP', 'capacitación', 'ingeniería'],
  authors: [{ name: 'SEDIMCORP' }],
  creator: 'SEDIMCORP',
  publisher: 'SEDIMCORP',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'SEDIMCORP - Certificados Digitales',
    description: 'Plataforma de generación y validación de constancias y certificados digitales.',
    url: 'https://sedimcorp.com',
    siteName: 'SEDIMCORP',
    images: [
      {
        url: 'https://sedimcorp.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SEDIMCORP',
      },
    ],
    locale: 'es_PE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEDIMCORP - Certificados Digitales',
    description: 'Plataforma de generación y validación de constancias y certificados digitales.',
    images: ['https://sedimcorp.com/twitter-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#009173',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 4000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
