import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../styles/globals.css'; 

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Mi Tienda Online', 
  description: 'Tienda de productos y artículos esenciales para diabéticos.', 
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
       <body className={`${inter.className}`}> 
        {children}
      </body>
    </html>
  );
}