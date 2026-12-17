import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, Pagination } from "swiper/modules";
import Image from "next/image";
import { LuCheck, LuChevronLeft, LuChevronRight } from "react-icons/lu";

import "swiper/css";
import "swiper/css/pagination";
import dumbbells from "../image/dumbbells.jpg";
import dumbbells2 from "../image/dumbbells2.jpg";
import dumbbells3 from "../image/dumbbells3.jpg";
import dumbbells4 from "../image/dumbbells4.jpg";

const plans = [
  { name: "SupremeFit", price: 50, detail: "1 singură ședință", image: dumbbells2 },
  { name: "PrimeFit", price: 350, detail: "Abonament lunar 8 ședințe", image: dumbbells },
  { name: "Suprem 6", price: 2200, detail: "6 luni nelimitat", image: dumbbells3 },
  { name: "Cel mai POPULAR #2", price: 500, detail: "Abonament lunar nelimitat", image: dumbbells3, popular: true },
  { name: "Cel mai POPULAR #1", price: 450, detail: "Abonament lunar 12 ședințe", image: dumbbells3, popular: true },
  { name: "Cel mai POPULAR #3", price: 1200, detail: "3 luni nelimitat", image: dumbbells3, popular: true },
  { name: "Infinity 12", price: 4000, detail: "12 luni nelimitat", image: dumbbells3 },
  { name: "Sesiunea Stelară", price: 160, detail: "1 ședință personală", image: dumbbells4 },
  { name: "FitPass Gold", price: 1700, detail: "12 ședințe personale", image: dumbbells4 },
];

const arrow =
  "flex h-12 w-12 items-center justify-center rounded-md border border-line transition-colors duration-200 hover:border-accent disabled:cursor-not-allowed disabled:opacity-30";

function Plans() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [index, setIndex] = useState(4);

  return (
    <section id="Abonamente" className="plans scroll-mt-20 py-20 sm:py-28">
      <div className="shell">
        <div className="mb-10 flex items-end justify-between gap-4" data-reveal>
          <div>
            <p className="eyebrow">A&D Fitness</p>
            <h2 className="heading">Abonamente</h2>
          </div>
          <div className="hidden gap-3 sm:flex">
            <button
              type="button"
              className={arrow}
              onClick={() => swiper?.slidePrev()}
              disabled={index === 0}
              aria-label="Abonamentul anterior"
            >
              <LuChevronLeft size={22} />
            </button>
            <button
              type="button"
              className={arrow}
              onClick={() => swiper?.slideNext()}
              disabled={index === plans.length - 1}
              aria-label="Abonamentul următor"
            >
              <LuChevronRight size={22} />
            </button>
          </div>
        </div>

        <Swiper
          modules={[A11y, Pagination]}
          onSwiper={setSwiper}
          onSlideChange={(s) => setIndex(s.activeIndex)}
          grabCursor
          centeredSlides
          initialSlide={4}
          spaceBetween={16}
          slidesPerView={1.15}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
          className="!pb-12"
          data-reveal
        >
          {plans.map((plan) => (
            <SwiperSlide key={plan.name} className="!h-auto">
              <article
                className={`relative isolate flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-md border p-7 ${
                  plan.popular ? "border-accent" : "border-line"
                }`}
              >
                <Image
                  src={plan.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw"
                  className="-z-20 object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/75 to-black/30" />
                <h3
                  className={`mb-auto self-start rounded px-4 py-1.5 text-sm font-semibold ${
                    plan.popular
                      ? "bg-gradient-to-r from-brand to-brand2"
                      : "bg-black/60 backdrop-blur"
                  }`}
                >
                  {plan.name}
                </h3>
                <p className="mt-8 font-display text-6xl font-extrabold leading-none tabular-nums">
                  {plan.price}
                  <span className="ml-2 text-2xl text-muted">Lei</span>
                </p>
                <ul className="mt-5 space-y-2 border-t border-white/15 pt-5">
                  {[plan.detail, "Oricând"].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <LuCheck className="shrink-0 text-accent" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Plans;
