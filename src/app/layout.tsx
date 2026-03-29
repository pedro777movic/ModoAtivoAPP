import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Protocolo 90',
  description: 'Prontidão instantânea em 90 segundos',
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
      </head>
      <body className="font-mono antialiased bg-black text-white selection:bg-[#4DCEFF] selection:text-black">
        {children}
      </body>
    </html>
  );
}
