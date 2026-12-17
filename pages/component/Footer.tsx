import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { LuMapPin, LuPhone, LuMail } from "react-icons/lu";

const title = "mb-4 font-display text-lg font-bold uppercase tracking-wide";
const social =
  "flex h-11 w-11 items-center justify-center rounded-md border border-line transition-colors duration-200 hover:border-accent hover:text-accent";
const contact = "flex items-start gap-3";
const icon = "mt-1 shrink-0 text-accent";

const Footer = () => {
  return (
    <footer className="border-t border-line bg-black">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[auto_1fr_1fr_1.5fr] lg:gap-16">
        <div>
          <Link href="/">
            <Image src="/logo.png" alt="A&D Fitness" width={112} height={112} />
          </Link>
        </div>

        <div>
          <h2 className={title}>Social</h2>
          <div className="flex gap-3">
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
          <h2 className={title}>Menu</h2>
          <ul className="space-y-3 text-muted">
            <li>
              <Link href="/" className="hover:text-white">Acasă</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">Despre Noi</Link>
            </li>
            <li>
              <Link href="/rezultate" className="hover:text-white">Rezultate</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={title}>Contacte</h2>
          <ul className="space-y-3 text-muted">
            <li className={contact}>
              <LuMapPin className={icon} aria-hidden />
              <span>Bulevardul Alexandru cel Bun 80, Ialoveni 6801, Moldova</span>
            </li>
            <li className={contact}>
              <LuPhone className={icon} aria-hidden />
              <a href="tel:076739600" className="hover:text-white">076739600</a>
            </li>
            <li className={contact}>
              <LuMail className={icon} aria-hidden />
              <a href="mailto:suladanu@gmail.com" className="break-all hover:text-white">
                suladanu@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
