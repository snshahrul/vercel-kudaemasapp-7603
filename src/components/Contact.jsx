import { useState, startTransition } from "react";
import { MapPin, Phone, Mail, Building, ArrowUpRight, Send, MessageCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

const WHATSAPP_NUMBER = "60173670403";
const EMAIL = "zulhaiqalresources01@gmail.com";

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const f = c.form;
  const [status, setStatus] = useState("");
  const [waLink, setWaLink] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Honeypot: people cannot see or fill this field. Bots usually fill it.
    // Drop the enquiry silently so no email and no WhatsApp window is created.
    if (data.website_url) return;

    const lines = [
      `Name: ${data.name}`,
      data.company ? `Company: ${data.company}` : null,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      data.service ? `Service: ${data.service}` : null,
      `Message: ${data.message}`,
    ].filter(Boolean);

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `${t.whatsapp.message}\n\n${lines.join("\n")}`
    )}`;
    setWaLink(waUrl);
    startTransition(() => {
      setStatus("sending");
    });

    // Open WhatsApp in a new tab (triggered by the click, so pop-ups are usually allowed)
    const win = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (win) win.opener = null;
    const waOpened = !!win;

    // Send the same enquiry by email through Web3Forms
    let emailSent = false;
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
    if (accessKey) {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `New Enquiry — ${data.service || "General"} (${data.name})`,
            from_name: "Zulhaiqal Resources Website",
            replyto: data.email,
            Name: data.name,
            Company: data.company || "-",
            Email: data.email,
            Phone: data.phone,
            Service: data.service || "-",
            Message: data.message,
          }),
        });
        const json = await res.json();
        emailSent = res.ok && json.success === true;
      } catch {
        emailSent = false;
      }
    }

    const success = emailSent || waOpened;

    if (emailSent && waOpened) {
      setStatus("both");
    } else if (waOpened) {
      setStatus("wa");
    } else if (emailSent) {
      // Email delivered but WhatsApp was blocked — enquiry still sent successfully.
      setStatus("wa");
    } else {
      setStatus("error");
    }

    if (success) {
      form.reset();
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-brand-ink section-pad">
      {/* Kuala Lumpur skyline as the section background */}
      <img
        src="/gallery/contact-bg.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-ink/65 via-brand-ink/55 to-brand-dark/65" />
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" aria-hidden="true" />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow-center text-red-300">{c.eyebrow}</p>
          <h2 className="section-title-light">{c.title}</h2>
          <p className="section-lead text-gray-100">{c.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal className="space-y-4">
            <InfoCard icon={MapPin} title={c.addressLabel} lines={c.address} />
            <InfoCard
              icon={Phone}
              title={c.phoneLabel}
              lines={["017-367 0403"]}
              href="tel:+60173670403"
            />
            <InfoCard
              icon={Mail}
              title={c.emailLabel}
              lines={[EMAIL]}
              href={`mailto:${EMAIL}`}
            />
            <InfoCard icon={Building} title={c.bankLabel} lines={[c.bankValue]} />
          </Reveal>

          <Reveal delay={120}>
            <form
              className="relative space-y-5 overflow-hidden rounded-4xl border border-brand-sand/70 bg-brand-cream/95 p-6 shadow-lift md:p-8"
              onSubmit={handleSubmit}
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-red via-brand-dark to-transparent" />

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={f.name} name="name" placeholder={f.namePh} />
                <Field label={f.company} name="company" placeholder={f.companyPh} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label={f.email}
                  name="email"
                  type="email"
                  placeholder={f.emailPh}
                />
                <Field label={f.phone} name="phone" placeholder={f.phonePh} />
              </div>
              <Field label={f.service} name="service" placeholder={f.servicePh} />
              {/* Honeypot field: hidden from people, but bots may fill it. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
              >
                <label htmlFor="website_url">Website</label>
                <input
                  id="website_url"
                  type="text"
                  name="website_url"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-bold text-gray-700">
                  {f.message}
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder={f.messagePh}
                  className="field resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary group w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "sending" ? f.sending : f.submit}
                <Send size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              {status && status !== "sending" && (
                <div
                  role="status"
                  className={`space-y-2 rounded-2xl border px-4 py-3 text-sm font-semibold ${
                    status === "error"
                      ? "border-brand-red/30 bg-brand-red/10 text-brand-dark"
                      : "border-emerald-200 bg-emerald-50 text-emerald-800"
                  }`}
                >
                  <p>
                    {status === "both"
                      ? f.successBoth
                      : status === "wa"
                        ? f.successWa
                        : f.error}
                  </p>
                  {waLink && status !== "error" && (
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-bold text-emerald-900 underline underline-offset-2 hover:text-brand-red"
                    >
                      <MessageCircle size={14} /> {f.openWhatsapp}
                    </a>
                  )}
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon: Icon, title, lines, href }) {
  const Content = (
    <div className="group flex items-start gap-4 rounded-3xl border border-brand-sand/70 bg-brand-cream/95 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-red/30 hover:bg-brand-cream hover:shadow-soft">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-brand-red shadow-soft ring-1 ring-black/5 transition-all duration-300 group-hover:bg-brand-red group-hover:text-white group-hover:ring-brand-red">
        <Icon size={20} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">
          {title}
        </p>
        {lines.map((l) => (
          <p key={l} className="mt-0.5 break-words text-sm font-semibold text-brand-black">
            {l}
          </p>
        ))}
      </div>
      {href && (
        <ArrowUpRight
          size={16}
          className="mt-1 shrink-0 text-gray-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-red"
        />
      )}
    </div>
  );
  return href ? (
    <a href={href} className="block">
      {Content}
    </a>
  ) : (
    Content
  );
}

function Field({ label, name, type = "text", placeholder }) {
  return (
    <div>
      <label className="mb-1.5 block text-[13px] font-bold text-gray-700">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required
        placeholder={placeholder}
        className="field"
      />
    </div>
  );
}
