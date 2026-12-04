import type { AppProps } from 'next/app';
import { PT_Serif } from 'next/font/google';
import '../styles/globals.css';

const ptSerif = PT_Serif({
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  subsets: ['cyrillic', 'latin'],
  display: 'swap',
  fallback: ['Times', 'serif'],
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <style>{`:root { --font-serif: ${ptSerif.style.fontFamily}; }`}</style>
      <Component {...pageProps} />
    </>
  );
}
