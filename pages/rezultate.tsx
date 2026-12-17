import Head from "next/head";
import Image from "next/image";
import Review1 from "./image/dana.png";
import Review2 from "./image/alexandru.png";
import Review3 from "./image/sergiu.png";
import ghena_before from "./image/ghena_before.png";
import ghena_after from "./image/ghena_after.png";
import misha_before from "./image/misha_before.png";
import misha_after from "./image/misha_after.png";
import { FaStar } from "react-icons/fa";
import { LuArrowRight } from "react-icons/lu";

const transformations = [
  { before: ghena_before, after: ghena_after },
  { before: misha_before, after: misha_after },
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
        <link rel="icon" href="favicon.ico" />
        <link rel="shortcut icon" href="logo.png" />
        <link rel="mask-icon" href="favicon.ico" />
        <link rel="apple-touch-icon" href="logo.png" />
        <meta
          name="description"
          content="Descoperă rezultatele uimitoare obținute la A&D Fitness. Vezi transformările impresionante ale clienților noștri și inspiră-te să îți atingi propriile obiective de sănătate și formă fizică. Împreună, putem construi succesul tău!"
        />
      </Head>
      <section className="shell pb-20 pt-32 sm:pt-40">
        <div data-reveal>
          <p className="eyebrow">A&D Fitness</p>
          <h1 className="heading mb-10">Rezultate</h1>
        </div>
        <div className="space-y-6">
          {transformations.map(({ before, after }, i) => (
            <div
              key={i}
              className="card grid items-center gap-2 p-4 sm:grid-cols-[1fr_auto_1fr] sm:p-8"
              data-reveal
            >
              {[before, after].map((photo, step) => (
                <figure
                  key={step}
                  className={
                    step
                      ? "row-start-3 sm:col-start-3 sm:row-start-1"
                      : "row-start-1"
                  }
                >
                  <figcaption
                    className={`mx-auto w-fit rounded-full px-4 py-1 text-sm font-semibold uppercase tracking-widest ${
                      step ? "bg-gradient-to-r from-brand to-brand2" : "border border-line text-muted"
                    }`}
                  >
                    {step ? "După" : "Înainte"}
                  </figcaption>
                  <Image
                    src={photo}
                    alt={`Transformarea ${i + 1}, ${step ? "după" : "înainte"}`}
                    sizes="(min-width: 640px) 45vw, 100vw"
                    className="mx-auto w-full max-w-md"
                    priority={i === 0}
                  />
                </figure>
              ))}
              <LuArrowRight
                size={32}
                aria-hidden
                className="row-start-2 mx-auto rotate-90 text-accent sm:col-start-2 sm:row-start-1 sm:rotate-0"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-24">
        <h2 className="heading mb-10" data-reveal>
          Recenzii
        </h2>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {reviews.map((review) => (
            <figure key={review.name} className="card flex flex-col p-7" data-reveal>
              <div className="mb-5 flex gap-1 text-amber-400" role="img" aria-label="5 din 5 stele">
                {[0, 1, 2, 3, 4].map((n) => (
                  <FaStar key={n} aria-hidden />
                ))}
              </div>
              <blockquote className="leading-relaxed text-muted">{review.text}</blockquote>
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
      </section>
    </>
  );
};

export default Suplement;
