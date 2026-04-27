import { Inter, Montserrat, Shadows_Into_Light } from 'next/font/google';

import { rootMetadata } from '@/config';
import { neue_montreal } from '@/fonts';
import { Offcanvas } from '@/layout';
import { Providers } from '@/providers';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['800'],
  variable: '--font-montserrat',
});
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const shadowsIntoLight = Shadows_Into_Light({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-cursive',
});

/** @type {import('next').Metadata} */
export const metadata = rootMetadata;

/** @param {import('react').PropsWithChildren<unknown>} */
export default function RootLayout({ children }) {
  return (
    <html
      lang='en'
      dir='ltr'
      className={`${neue_montreal.variable} ${montserrat.variable} ${inter.variable} ${shadowsIntoLight.variable}`}
    >
      <body className={neue_montreal.className}>
        <div className='noise-overlay' />
        <Providers>
          <Offcanvas />
          {children}
        </Providers>
      </body>
    </html>
  );
}
