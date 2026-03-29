import type {Metadata} from 'next';
import './globals.css';
import { PwaRegister } from '@/components/protocol/PwaRegister';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Protocolo 90',
  description: 'Prontidão instantânea em 90 segundos',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Protocolo 90',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="font-mono antialiased bg-black text-white selection:bg-[#4DCEFF] selection:text-black">
        <PwaRegister />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
