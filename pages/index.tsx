import React from "react";
import Head from "next/head";
import { LuArrowDown } from "react-icons/lu";
import HeroVideo from "@/components/HeroVideo";
import PopupButton from "@/components/Orar";
import Plans from "@/components/Plans";

export default function Home() {
  return (
    <>
      <Head>
        <title>A&D Fitness</title>
        <meta
          name="description"
          content="Descoperă A&D Fitness, locul unde sănătatea și forma fizică se împletesc într-o experiență antrenantă. Începe-ți călătoria către o viață mai sănătoasă și mai activă cu antrenamente personalizate și o comunitate dedicată."
        />
      </Head>
      <section className="relative isolate flex min-h-screen min-h-[100svh] items-end overflow-hidden">
        <HeroVideo />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-black/60 to-black/40" />
        <div className="shell pb-20 pt-28 sm:pb-16">
          <h1 className="font-display text-[clamp(2.75rem,min(14vw,15svh),7.5rem)] uppercase leading-[1.15]">
            {/* Each line sits in a mask so it can slide up into view; the top padding keeps Ă/Î accents unclipped. */}
            <span className="-mt-[0.2em] block overflow-hidden pb-[0.06em] pt-[0.2em]">
              <span className="block" data-hero-line>
                Fitnessul este
              </span>
            </span>
            <span className="-mt-[0.2em] block overflow-hidden pb-[0.06em] pt-[0.2em]">
              <span className="block" data-hero-line>
                o călătorie
              </span>
            </span>
            <span className="-mt-[0.2em] block overflow-hidden pb-[0.06em] pt-[0.2em]">
              <span className="block" data-hero-line>
                Hai să începem!
              </span>
            </span>
          </h1>
          <p className="mt-4 text-lg font-medium sm:text-xl" data-hero-item>
            Bulevardul Alexandru cel Bun 80, Ialoveni
          </p>
          <div className="mt-8 flex flex-wrap gap-3" data-hero-item>
            <a href="#Abonamente" className="btn-primary">
              Vezi Abonamente
              <LuArrowDown aria-hidden />
            </a>
            <PopupButton />
          </div>
        </div>
      </section>
      <Plans />
    </>
  );
}
