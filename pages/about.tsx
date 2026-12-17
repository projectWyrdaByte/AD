import Head from "next/head";
import Image from "next/image";
import React from "react";
import { LuDumbbell, LuShowerHead, LuShieldCheck, LuUserCheck } from "react-icons/lu";
import ph from "./image/about_ph.png";

const features = [
  {
    icon: LuUserCheck,
    title: "Antrenament Personalizat",
    text: "Sala dispune de antrenori specializați în antrenament personalizat, care creează programe adaptate fiecărui membru. Aceștia oferă îndrumare, monitorizare și motivație pentru obținerea rezultatelor dorite.",
  },
  {
    icon: LuDumbbell,
    title: "Echipamente Moderne",
    text: "Sala modernă de fitness oferă echipamente de ultimă generație precum benzi de alergat, biciclete eliptice, steppere, aparate de forță și greutăți libere, acoperind o gamă variată de opțiuni pentru antrenamentul cardiovascular, de forță și dezvoltarea musculară.",
  },
  {
    icon: LuShowerHead,
    title: "Vestiare și dușuri",
    text: "Lângă sala de sport sunt vestiare separate pentru bărbați și femei, cu dulapuri pentru depozitarea obiectelor personale și a hainelor. Există și dușuri pentru igienizare după antrenament.",
  },
  {
    icon: LuShieldCheck,
    title: "Supraveghere și asistență",
    text: "În sală, personal instruit oferă asistență și supraveghere în timpul antrenamentelor, garantând respectarea regulilor de siguranță și utilizarea corectă a echipamentelor.",
  },
];

const About = () => {
  return (
    <div>
      <Head>
        <title>Despre Noi - A&D</title>
        <link rel="icon" href="favicon.ico" />
        <link rel="shortcut icon" href="logo.png" />
        <link rel="mask-icon" href="favicon.ico" />
        <link rel="apple-touch-icon" href="logo.png" />
        <meta
          name="description"
          content="A&D Fitness - Descoperă cine suntem, misiunea noastră și angajamentul pentru sănătate și formă fizică. Cunoaște echipa noastră pasionată și obiectivele noastre în sprijinul unei vieți active și sănătoase."
        />
      </Head>
      <section className="shell pb-24 pt-32 sm:pt-40">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div data-reveal>
            <p className="eyebrow">Despre Noi</p>
            <h1 className="heading">De ce trebuie să alegi A&D</h1>
          </div>
          <div
            className="mx-auto w-4/5 max-w-sm lg:row-span-2 lg:w-full lg:max-w-none"
            data-reveal
          >
            <Image
              src={ph}
              alt="Antrenor A&D Fitness"
              sizes="(min-width: 1024px) 480px, 80vw"
              priority
            />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-6" data-reveal>
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand2">
                  <Icon size={24} aria-hidden />
                </span>
                <h2 className="mb-2 font-display text-xl font-bold uppercase leading-tight">
                  {title}
                </h2>
                <p className="leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default About;
