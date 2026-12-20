import { LuPhone, LuStar } from "react-icons/lu";
import { PHONE, PHONE_HREF } from "@/lib/contact";

type Plan = { name: string; detail: string; price: number; popular?: boolean };

// Plans without a brand name of their own are titled by what they include.
const groups: { title: string; plans: Plan[] }[] = [
  {
    title: "Lunare",
    plans: [
      { name: "PrimeFit", detail: "8 ședințe pe lună", price: 350 },
      { name: "Abonament lunar", detail: "12 ședințe pe lună", price: 450, popular: true },
      { name: "Abonament lunar", detail: "Nelimitat", price: 500 },
    ],
  },
  {
    title: "Pe termen lung",
    plans: [
      { name: "Abonament 3 luni", detail: "Nelimitat", price: 1200 },
      { name: "Suprem 6", detail: "6 luni, nelimitat", price: 2200 },
      { name: "Infinity 12", detail: "12 luni, nelimitat", price: 4000 },
    ],
  },
  {
    title: "Antrenament personal",
    plans: [
      { name: "Sesiunea Stelară", detail: "1 ședință personală", price: 160 },
      { name: "FitPass Gold", detail: "12 ședințe personale", price: 1700 },
    ],
  },
  {
    title: "Fără abonament",
    plans: [{ name: "SupremeFit", detail: "1 ședință", price: 50 }],
  },
];

export default function Plans() {
  return (
    <section id="Abonamente" className="scroll-mt-20 py-16 sm:py-24">
      <div className="shell">
        <h2 className="heading mb-10 sm:mb-14">Abonamente</h2>

        {groups.map((group) => (
          <div
            key={group.title}
            className="grid border-t-4 border-white pb-10 pt-5 md:grid-cols-[1fr_2fr] md:gap-10 md:pb-14"
          >
            <h3 className="mb-3 font-display text-2xl uppercase leading-tight sm:text-3xl">
              {group.title}
            </h3>
            <ul>
              {group.plans.map((plan) => (
                <li
                  key={plan.name + plan.detail}
                  className={`flex items-center justify-between gap-4 px-4 py-4 ${
                    plan.popular ? "bg-brand" : "border-b border-line"
                  }`}
                >
                  <div>
                    <p className="text-lg font-semibold sm:text-xl">{plan.name}</p>
                    <p className={plan.popular ? "text-white" : "text-muted"}>{plan.detail}</p>
                    {plan.popular && (
                      <p className="mt-1 flex items-center gap-1.5 font-semibold">
                        <LuStar className="fill-star text-star" aria-hidden />
                        Cel mai popular
                      </p>
                    )}
                  </div>
                  <p className="shrink-0 font-display text-4xl leading-tight sm:text-6xl sm:leading-tight">
                    {plan.price}
                    <span className="ml-2 font-sans text-lg font-semibold">lei</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-6 border-t-4 border-white pt-8">
          <p className="font-display text-2xl uppercase leading-tight sm:text-3xl">
            Vrei un abonament?
          </p>
          <a href={PHONE_HREF} className="btn-primary">
            <LuPhone aria-hidden />
            Sună-ne: {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}
