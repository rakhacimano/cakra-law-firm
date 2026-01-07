import { Merriweather, Inter, Instrument_Serif } from 'next/font/google';
import "./globals.css";

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-serif',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-luxury",
});

export const metadata = {
  title: "Cakra Law Firm",
  description: "Clarity. Transparency. Excellence.",
};

import SmoothScrollLayout from '../components/layout/SmoothScrollLayout';
import Navbar from '../components/layout/Navbar';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${merriweather.variable} ${inter.variable} ${instrumentSerif.variable}`}>
        <SmoothScrollLayout>
          <Navbar />
          {children}
        </SmoothScrollLayout>
      </body>
    </html>
  );
}
