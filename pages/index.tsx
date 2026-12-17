import React, { useEffect, useRef } from "react";
import Slider from "./component/Slider";
import Head from "next/head";
import PopupButton from "./component/Orar";
import { LuArrowDown } from "react-icons/lu";

export default function Home() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.current?.pause();
    }
  }, []);

  return (
    <>
      <Head>
        <title>A&D Fitness</title>
        <link rel="icon" href="favicon.ico" />
        <link rel="shortcut icon" href="logo.png" />
        <link rel="mask-icon" href="favicon.ico" />
        <link rel="apple-touch-icon" href="logo.png" />
        <meta
          name="description"
          content="Descoperă A&D Fitness, locul unde sănătatea și forma fizică se împletesc într-o experiență antrenantă. Începe-ți călătoria către o viață mai sănătoasă și mai activă cu antrenamente personalizate și o comunitate dedicată."
        />
      </Head>
      <section className="relative isolate flex min-h-screen min-h-[100svh] items-end overflow-hidden">
        <video
          ref={video}
          className="absolute inset-0 -z-20 h-full w-full object-cover will-change-transform"
          data-parallax
          autoPlay
          playsInline
          loop
          muted
          aria-hidden
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-black/60 to-black/40" />
        <div className="shell pb-20 pt-32 sm:pb-28">
          <p className="eyebrow" data-hero-item>
            A&D Fitness · Ialoveni
          </p>
          <h1 className="font-display text-4xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {/* Each line sits in a mask so it can slide up into view. */}
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="block" data-hero-line>
                Fitnessul este
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="block" data-hero-line>
                o călătorie
              </span>
            </span>
            <span className="mt-2 block overflow-hidden pb-[0.06em]">
              <span className="block" data-hero-line>
                <span className="text-accent">Hai</span> să începem!
              </span>
            </span>
          </h1>
          <div className="mt-10 flex flex-wrap gap-3" data-hero-item>
            <a href="#Abonamente" className="btn-primary">
              Vezi Abonamente
              <LuArrowDown aria-hidden />
            </a>
            <PopupButton />
          </div>
        </div>
      </section>
      <Slider />
    </>
  );
}
