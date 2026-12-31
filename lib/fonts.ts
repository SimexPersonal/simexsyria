import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic, Marcellus, Noto_Kufi_Arabic } from "next/font/google";

// adjustFontFallback is off because the generated fallbacks (Arial, Times) contain Arabic
// glyphs and would be used before the Arabic fonts that follow in the stack.
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-marcellus", adjustFontFallback: false });
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-plex", adjustFontFallback: false });
// Arabic glyphs also appear on English pages (registered names, language link), but only there on demand.
const kufi = Noto_Kufi_Arabic({ subsets: ["arabic"], variable: "--font-kufi", preload: false });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600"], variable: "--font-plex-arabic", preload: false });

export const fontVariables = [marcellus, plex, kufi, plexArabic].map((f) => f.variable).join(" ");
