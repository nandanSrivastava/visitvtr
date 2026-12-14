import type { AppProps } from "next/app";
import { Fraunces, Libre_Caslon_Display, Schibsted_Grotesk } from "next/font/google";
import "@/styles/globals.css";

// Self-hosted at build time: no request to Google from the visitor's browser.
const caslon = Libre_Caslon_Display({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-caslon" });
// latin-ext carries the rupee sign (₹).
const schibsted = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-schibsted" });
// The "VISIT VTR" wordmark only: a heavy, soft serif that matches the lettering on the logo badge.
const fraunces = Fraunces({ weight: "800", subsets: ["latin"], display: "swap", variable: "--font-fraunces" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div id="top" className={`${caslon.variable} ${schibsted.variable} ${fraunces.variable} app`}>
      <Component {...pageProps} />
    </div>
  );
}
