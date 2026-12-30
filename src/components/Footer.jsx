import { Phone, Mail, MapPin, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t, lang } = useLanguage();
  const f = t.footer;
  const base = lang === "bm" ? "/bm" : "/en";

  const links = [
    [`${base}#about`, t.nav.about],
    [`${base}#services`, t.nav.services],
    [`${base}#mission`, t.nav.mission],
    [`${base}#credentials`, t.nav.credentials],
    [`${base}#contact`, t.nav.contact],
  ];

  return (
    <footer className="relative overflow-hidden bg-brand-black text-gray-300">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark" />
      <div className="h-1 w-full bg-gradient-to-r from-brand-red via-brand-dark to-brand-red" />

      <div className="container-x relative py-16">
        <div className="grid gap-12 md:grid-cols-[1.2fr_0.7fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex shrink-0 rounded-xl bg-brand-cream p-1.5">
                <Logo className="h-11 w-auto" />
              </span>
              <div>
                <p className="font-display text-lg font-extrabold leading-tight text-white">
                  ZULHAIQAL
                </p>
                <p className="font-display text-lg font-extrabold leading-tight text-brand-red">
                  RESOURCES
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-gray-400">
              {f.desc}
            </p>
            <Link
              to={`${base}#home`}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:border-brand-red/60 hover:bg-brand-red"
            >
              <ArrowUp size={14} /> Top
            </Link>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              {f.quickLinks}
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {links.map(([href, label]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="inline-flex items-center gap-2 text-gray-400 transition hover:translate-x-0.5 hover:text-brand-red"
                  >
                    <span className="h-1 w-1 rounded-full bg-brand-red" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              {f.contact}
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-red/15 text-brand-red">
                  <MapPin size={15} />
                </span>
                <span className="leading-relaxed text-gray-400">
                  Menara Arina Uniti, Unit 12-01A, Tingkat 12, Jalan Raja Muda
                  Abdul Aziz, Kampung Baru, 50300 Kuala Lumpur
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-red/15 text-brand-red">
                  <Phone size={15} />
                </span>
                <a
                  href="tel:+60173670403"
                  className="text-gray-300 transition hover:text-brand-red"
                >
                  017-367 0403
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-red/15 text-brand-red">
                  <Mail size={15} />
                </span>
                <a
                  href="mailto:zulhaiqalresources01@gmail.com"
                  className="break-all text-gray-300 transition hover:text-brand-red"
                >
                  zulhaiqalresources01@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-2 border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} ZULHAIQAL RESOURCES. {f.rights}
          </p>
          <p>{f.registrationLine}</p>
        </div>
      </div>
    </footer>
  );
}
