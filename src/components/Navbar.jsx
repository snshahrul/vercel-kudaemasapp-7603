import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

// Internal routes use Link (fast in-app switch). Phone, email and web links use a normal anchor.
function SmartLink({ href, className, onClick, children }) {
  const external = /^(tel:|mailto:|https?:)/.test(href);
  if (external) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
import Logo from "./Logo";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // desktop dropdown key
  const [openMobile, setOpenMobile] = useState(null); // mobile accordion key
  const navRef = useRef(null);
  const { t } = useLanguage();
  const location = useLocation();

  // Keep the /en or /bm prefix in links
  const base = location.pathname.startsWith("/bm") ? "/bm" : "/en";

  useEffect(() => {
    let ticking = false;
    let rafId = 0;
    const update = () => {
      ticking = false;
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Dropdown content for each section (Home has none)
  const dropdowns = {
    about: [
      { label: `${t.about.founded}: ${t.about.foundedValue}`, href: `${base}#about` },
      { label: `${t.about.hq}: ${t.about.hqValue}`, href: `${base}#about` },
      { label: `${t.about.registered}: ${t.about.registeredValue}`, href: `${base}#about` },
    ],
    services: t.services.items.map((item) => ({
      label: item.title,
      desc: item.desc,
      href: `${base}#services`,
    })),
    mission: [
      { label: t.mission.missionTitle, desc: t.mission.missionDesc, href: `${base}#mission` },
      { label: t.mission.visionTitle, desc: t.mission.visionDesc, href: `${base}#mission` },
    ],
    credentials: t.credentials.items.map((item) => ({
      label: item.label,
      href: `${base}#credentials`,
    })),
    gallery: t.gallery.items.map((item) => ({
      label: item.caption,
      href: `${base}#gallery`,
    })),
    contact: [
      { label: `${t.contact.phoneLabel}: 017-367 0403`, href: "tel:+60173670403" },
      {
        label: `${t.contact.emailLabel}: zulhaiqalresources01@gmail.com`,
        href: "mailto:zulhaiqalresources01@gmail.com",
      },
      { label: `${t.contact.bankLabel}: ${t.contact.bankValue}`, href: `${base}#contact` },
    ],
  };

  const links = [
    { key: "home", href: `${base}#home`, label: t.nav.home },
    { key: "about", href: `${base}#about`, label: t.nav.about },
    { key: "services", href: `${base}#services`, label: t.nav.services },
    { key: "mission", href: `${base}#mission`, label: t.nav.mission },
    { key: "credentials", href: `${base}#credentials`, label: t.nav.credentials },
    { key: "gallery", href: `${base}#gallery`, label: t.nav.gallery },
    { key: "contact", href: `${base}#contact`, label: t.nav.contact },
  ];

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-black/[0.06] bg-brand-sand/95 shadow-[0_8px_30px_-18px_rgba(13,13,13,0.35)]"
          : "border-transparent bg-brand-sand/85"
      }`}
    >
      <nav className="container-x flex items-center justify-between gap-4 py-3.5">
        {/* Logo */}
        <Link to={base} aria-label="Zulhaiqal Resources — Home" className="group flex shrink-0 items-center gap-2.5">
          <Logo className="h-10 w-auto transition-transform duration-300 group-hover:scale-105" />
          <span className="hidden text-[13px] font-extrabold leading-[1.15] tracking-wide sm:block">
            ZULHAIQAL
            <br />
            <span className="text-brand-red">RESOURCES</span>
          </span>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-1 xl:flex">
          {links.map((l) => {
            const hasMenu = Boolean(dropdowns[l.key]);
            const isOpen = openMenu === l.key;

            if (!hasMenu) {
              return (
                <li key={l.key}>
                  <Link
                    to={l.href}
                    className="group relative block whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-semibold text-gray-700 transition hover:text-brand-red"
                  >
                    {l.label}
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-brand-red transition-transform duration-300 group-hover:scale-x-100" />
                  </Link>
                </li>
              );
            }

            return (
              <li key={l.key} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : l.key)}
                  aria-expanded={isOpen}
                  className={`flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-semibold transition ${
                    isOpen ? "bg-brand-red/10 text-brand-red" : "text-gray-700 hover:text-brand-red"
                  }`}
                >
                  {l.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 overflow-hidden rounded-2xl border border-black/5 bg-white p-2 shadow-lift">
                    <Link
                      to={l.href}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between rounded-xl bg-brand-cream px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-red transition hover:bg-brand-red hover:text-white"
                    >
                      {l.label}
                      <ArrowUpRight size={13} />
                    </Link>
                    <ul className="mt-1 max-h-80 overflow-y-auto">
                      {dropdowns[l.key].map((d) => (
                        <li key={d.label}>
                          <SmartLink
                            href={d.href}
                            onClick={() => setOpenMenu(null)}
                            className="block rounded-xl px-3 py-2 transition hover:bg-brand-cream"
                          >
                            <span className="flex items-start gap-2 text-[13px] font-semibold leading-snug text-gray-800 hover:text-brand-red">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
                              {d.label}
                            </span>
                            {d.desc && (
                              <span className="mt-0.5 line-clamp-2 pl-3.5 text-[11px] leading-snug text-gray-500">
                                {d.desc}
                              </span>
                            )}
                          </SmartLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Right side */}
        <div className="flex shrink-0 items-center gap-2.5">
          <LanguageToggle />

          <Link
            to={`${base}#contact`}
            className="btn-primary hidden !px-4 !py-2.5 !text-[13px] sm:inline-flex"
          >
            {t.nav.cta} <ArrowUpRight size={15} />
          </Link>

          <button
            className="rounded-xl border border-black/10 bg-white p-2 text-brand-black transition hover:border-brand-red/30 hover:text-brand-red xl:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-black/5 bg-white transition-[max-height,opacity] duration-200 xl:hidden ${
          open ? "max-h-[85vh] overflow-y-auto opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="container-x flex flex-col py-3">
          {links.map((l) => {
            const hasMenu = Boolean(dropdowns[l.key]);
            const isOpen = openMobile === l.key;

            if (!hasMenu) {
              return (
                <li key={l.key}>
                  <Link
                    to={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-2 py-3 text-sm font-semibold text-gray-700 transition hover:bg-brand-cream hover:text-brand-red"
                  >
                    {l.label}
                    <ArrowUpRight size={15} className="text-gray-400" />
                  </Link>
                </li>
              );
            }

            return (
              <li key={l.key}>
                <button
                  type="button"
                  onClick={() => setOpenMobile(isOpen ? null : l.key)}
                  aria-expanded={isOpen}
                  className={`flex w-full items-center justify-between rounded-xl px-2 py-3 text-sm font-semibold transition ${
                    isOpen ? "bg-brand-cream text-brand-red" : "text-gray-700 hover:bg-brand-cream"
                  }`}
                >
                  {l.label}
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${isOpen ? "rotate-180 text-brand-red" : "text-gray-400"}`}
                  />
                </button>

                {isOpen && (
                  <ul className="mb-1 ml-2 space-y-1 border-l-2 border-brand-red/20 pl-3">
                    <li>
                      <Link
                        to={l.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-bold uppercase tracking-wider text-brand-red"
                      >
                        {l.label} <ArrowUpRight size={13} />
                      </Link>
                    </li>
                    {dropdowns[l.key].map((d) => (
                      <li key={d.label}>
                        <SmartLink
                          href={d.href}
                          onClick={() => setOpen(false)}
                          className="flex items-start gap-2 rounded-lg px-2 py-2 text-[13px] font-semibold leading-snug text-gray-700 hover:text-brand-red"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
                          {d.label}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
          <li className="pb-3 pt-2">
            <Link
              to={`${base}#contact`}
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              {t.nav.cta}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
