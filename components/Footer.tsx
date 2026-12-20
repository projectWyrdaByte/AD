import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { LuMapPin, LuPhone, LuMail } from "react-icons/lu";
import { ADDRESS, EMAIL, MAPS_HREF, PHONE, PHONE_HREF, SCHEDULE_SHORT } from "@/lib/contact";

const title = "mb-2 font-display text-xl uppercase";
const social =
  "flex h-11 w-11 items-center justify-center border border-line transition-colors duration-200 hover:border-brand hover:bg-brand";
// 44px tall so links are easy to tap.
const link = "flex min-h-[44px] items-center gap-3 transition-colors duration-200 hover:text-white";
const icon = "shrink-0 text-white";

const Footer = () => {
  return (
    <footer className="border-t border-line bg-black">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[auto_auto_auto_auto_minmax(0,18rem)] lg:justify-between lg:gap-8">
        <div>
          <Link href="/" className="inline-block">
            <Image src="/logo.png" alt="A&D Fitness" width={112} height={112} />
          </Link>
        </div>

        <div>
          <h2 className={title}>Social</h2>
          <div className="flex gap-3 pt-2">
            <a
              href="https://www.instagram.com/ad_fitness_ialoveni/"
              aria-label="Instagram"
              className={social}
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://www.facebook.com/adfitnesscentru?mibextid=LQQJ4d"
              aria-label="Facebook"
              className={social}
            >
              <FaFacebookF size={18} />
            </a>
          </div>
        </div>

        <div>
          <h2 className={title}>Meniu</h2>
          <ul className="text-muted">
            <li>
              <Link href="/" className={link}>Acasă</Link>
            </li>
            <li>
              <Link href="/about" className={link}>Despre Noi</Link>
            </li>
            <li>
              <Link href="/rezultate" className={link}>Rezultate</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={title}>Orar</h2>
          <dl className="max-w-xs text-muted">
            {SCHEDULE_SHORT.map(([days, hours]) => (
              <div key={days} className="flex min-h-[44px] items-center justify-between gap-6">
                <dt>{days}</dt>
                <dd className="tabular-nums text-white">{hours}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className={title}>Contacte</h2>
          <ul className="text-muted">
            <li>
              <a href={PHONE_HREF} className={link}>
                <LuPhone className={icon} aria-hidden />
                {PHONE}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className={link}>
                <LuMail className={icon} aria-hidden />
                <span className="break-all">{EMAIL}</span>
              </a>
            </li>
            <li>
              <a href={MAPS_HREF} target="_blank" rel="noopener" className={link}>
                <LuMapPin className={icon} aria-hidden />
                {ADDRESS}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-wrap items-center justify-between gap-x-6 py-3 text-muted">
          <p className="flex min-h-[44px] items-center">© {new Date().getFullYear()} A&D Fitness</p>
          <a
            href="https://madebydan.tech/?utm_source=adfitness&utm_medium=footer"
            target="_blank"
            rel="noopener"
            className="group flex min-h-[44px] items-center gap-1.5"
          >
            Site creat de
            <span className="font-semibold text-white underline decoration-brand decoration-2 underline-offset-4 group-hover:decoration-white">
              madebydan.tech
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
