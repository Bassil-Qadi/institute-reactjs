import { Inter, Poppins } from 'next/font/google';

export const MaterialSymbols = Poppins({
  subsets: ['latin'],
  weight: '200',
  display: 'block',
  variable: '--material-symbols',
  preload: false,
  style: 'normal',
  adjustFontFallback: false,
  fallback: ['Material Symbols Outlined'],
});

// Add this to your CSS 