import Head from "next/head";
import Image from "next/image";
import React from "react";
import { LuDumbbell, LuShowerHead, LuShieldCheck, LuUserCheck } from "react-icons/lu";
import gym from "@/images/about_gym.jpg";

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
        <meta
          name="description"
          content="A&D Fitness - Descoperă cine suntem, misiunea noastră și angajamentul pentru sănătate și formă fizică. Cunoaște echipa noastră pasionată și obiectivele noastre în sprijinul unei vieți active și sănătoase."
        />
      </Head>
      <section className="relative isolate pb-20 lg:pb-0">
        <div className="absolute inset-x-0 top-0 -z-10 h-[75svh] sm:h-[100svh]">
          <Image
            src={gym}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[35%_0%] sm:object-right-top"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-black/75 to-black/50" />
        </div>
        {/* Heading and features sit together, centred in the space below the navbar. */}
        <div className="shell flex flex-col pt-28 text-center lg:min-h-[100svh] lg:justify-center lg:pb-8 lg:pt-24">
          <h1 className="heading mb-10 lg:mb-12">De ce trebuie să alegi A&D</h1>
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t-4 border-white pt-5">
                <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-brand">
                  <Icon size={26} aria-hidden />
                </span>
                <h2 className="mb-2 font-display text-2xl uppercase leading-tight lg:flex lg:min-h-[3.75rem] lg:items-center lg:justify-center">
                  {title}
                </h2>
                <p className="leading-relaxed text-white/80">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default About;
