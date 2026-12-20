import Head from "next/head";
import Image from "next/image";
import Review1 from "@/images/dana.png";
import Review2 from "@/images/alexandru.png";
import Review3 from "@/images/sergiu.png";
import ghena_before from "@/images/ghena_before.webp";
import ghena_after from "@/images/ghena_after.webp";
import misha_before from "@/images/misha_before.webp";
import misha_after from "@/images/misha_after.webp";
import { PHONE, PHONE_HREF } from "@/lib/contact";
import { FaStar } from "react-icons/fa";
import { LuArrowRight, LuPhone } from "react-icons/lu";

const transformations = [
  { before: ghena_before, after: ghena_after, kg: [70, 92], fat: ["6.5%", "11%"] },
  { before: misha_before, after: misha_after, kg: [59, 78], fat: ["12.5%", "9.8%"] },
];

const reviews = [
  {
    name: "Dana Cojuhari",
    avatar: Review1,
    text: "The Best of the Best💪❤ Personalul foarte amabil și atmosfera perfectă pentru a începe o schimbare 💪💪💪🔥, personalul este prietenos și profesionist, mereu dispus să ofere sfaturi și să ajute.",
  },
  {
    name: "Alexandru Tonu",
    avatar: Review2,
    text: "Echipamentele sunt în general în stare bună, pentru prețul pe care îl plătim, nu am nimic de reproșat, iar programul lor flexibil face să fie ușor să încorporezi antrenamentele în rutina ta zilnică.",
  },
  {
    name: "Sergiu Alistar",
    avatar: Review3,
    text: "O sală comodă în centrul orașului, prețuri accesibile, atmosferă este prietenoasă, simt mereu că sunt într-o comunitate de oameni dedicați sănătății și fitnessului. Personal foarte amabil)",
  },
];

const Suplement = () => {
  return (
    <>
      <Head>
        <title>Rezultate - A&D</title>
        <meta
          name="description"
          content="Descoperă rezultatele uimitoare obținute la A&D Fitness. Vezi transformările impresionante ale clienților noștri și inspiră-te să îți atingi propriile obiective de sănătate și formă fizică. Împreună, putem construi succesul tău!"
        />
      </Head>
      <section className="shell pb-10 pt-28 sm:pt-36">
        <h1 className="heading mb-10 sm:mb-14">Rezultate</h1>
        {transformations.map(({ before, after, kg, fat }, i) => (
          <div
            key={i}
            className="grid gap-6 border-t-4 border-white pb-14 pt-5 lg:grid-cols-[1fr_2.4fr] lg:gap-10"
          >
            <div>
              <h2 className="flex items-center gap-3 font-display text-5xl leading-tight sm:text-6xl sm:leading-tight">
                {kg[0]}
                <LuArrowRight size={32} role="img" aria-label="la" />
                {kg[1]}
                <span className="self-end pb-2 font-sans text-xl font-semibold">kg</span>
              </h2>
              <p className="mt-2 text-lg text-muted">
                Grăsime corporală: de la {fat[0]} la {fat[1]}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              {[before, after].map((photo, step) => (
                <figure key={step}>
                  <Image
                    src={photo}
                    alt={`Transformarea ${i + 1}, ${step ? "după" : "înainte"}`}
                    sizes="(min-width: 1024px) 370px, 50vw"
                    className="w-full"
                    priority={i === 0}
                  />
                  <figcaption className="mt-3 text-center text-lg font-semibold">
                    {step ? "După" : "Înainte"}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="shell pb-20 sm:pb-28">
        <h2 className="heading mb-10 sm:mb-14">Recenzii</h2>
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
          {reviews.map((review) => (
            <figure key={review.name} className="flex flex-col border-t-4 border-white pt-5">
              <div className="mb-4 flex gap-1 text-star" role="img" aria-label="5 din 5 stele">
                {[0, 1, 2, 3, 4].map((n) => (
                  <FaStar key={n} aria-hidden />
                ))}
              </div>
              <blockquote className="text-lg leading-relaxed">{review.text}</blockquote>
              <figcaption className="mt-auto flex items-center gap-4 pt-6">
                <Image
                  src={review.avatar}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <span className="font-semibold">{review.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t-4 border-white pt-8">
          <p className="font-display text-2xl uppercase leading-tight sm:text-3xl">
            Vrei și tu rezultate?
          </p>
          <a href={PHONE_HREF} className="btn-primary">
            <LuPhone aria-hidden />
            Sună-ne: {PHONE}
          </a>
        </div>
      </section>
    </>
  );
};

export default Suplement;
