import "@/styles/globals.css";
import type { AppProps } from "next/app";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { Anton, Barlow } from "next/font/google";
import Head from "next/head";
import { Analytics } from "@vercel/analytics/react";
import { useRouter } from "next/router";
import { useMotion } from "@/lib/motion";

const body = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const display = Anton({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-display",
});

export default function App({ Component, pageProps }: AppProps) {
  const { asPath } = useRouter();
  useMotion(asPath);

  return (
    <>
      <Head>
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/icon-32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta
          name="keywords"
          content="A&D Fitness, adfitness, sală de fitness Ialoveni, sală de forță Ialoveni, sport Ialoveni, abonament sală, antrenament personal, antrenament de forță, cardio, pierdere în greutate"
        />
      </Head>
      <div className={`${body.variable} ${display.variable} font-sans`}>
        <NavBar />
        <main>
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
      <Analytics />
    </>
  );
}
