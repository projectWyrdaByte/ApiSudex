import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import { Nunito, Vollkorn } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import NavBar from "./components/NavBar";
import { LanguageProvider } from "../public/LanguageContext";

const nunito = Nunito({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-nunito",
});
const vollkorn = Vollkorn({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-vollkorn",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <LanguageProvider>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="google-site-verification"
          content="rfmUZHof7-SwUw3HEMPxxrCLnf9SD8_c4TPcKpWzvG4"
        />
        <meta
          name="google-site-verification"
          content="Ae1FerjJiEXsjZacAi2UYg0-ONm5uNZuJbiA6riQ9TQ"
        />
        <link rel="icon" href="/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo.png" />
      </Head>
      <div
        className={`${nunito.variable} ${vollkorn.variable} font-nunito text-dark_purple`}
      >
        <NavBar />
        <Component {...pageProps} />
      </div>
      <Analytics />
    </LanguageProvider>
  );
}
