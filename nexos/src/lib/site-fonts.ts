import { Google_Sans, Rock_Salt } from 'next/font/google';

export const googleSans = Google_Sans({ subsets: ['latin'], weight: 'variable', style: ['normal', 'italic'], variable: '--font-google-sans', display: 'swap', adjustFontFallback: false });

/** Loose marker handwriting for the hero word only. */
export const rockSalt = Rock_Salt({ subsets: ['latin'], weight: '400', display: 'swap' });
