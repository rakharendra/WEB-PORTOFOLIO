import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['italic', 'normal'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata = {
  title: 'Rakha Rendra | Portofolio',
  description: 'Portofolio Design Graphic, UI/UX, dan Web Dev oleh Rakha Rendra.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-surface-bg text-text-main font-sans min-h-screen">
        {children}
      </body>
    </html>
  );
}
