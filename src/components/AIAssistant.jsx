import { useEffect, useRef, useState } from "react";
import { Bot, Send, X, Sparkles, RotateCcw } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import ChatMessage from "./ChatMessage";

// -------------------------------------------------------------
// Offline fallback — used when the server-side AI endpoint is unavailable
// -------------------------------------------------------------
const KNOWLEDGE = {
  services: {
    en: "We offer 5 core services:\n• Electrical Engineering Work\n• Civil Engineering Work\n• Mechanical Engineering Work\n• Supply (electrical equipment, cables, accessories & related materials)\n• Cleaning Services\n\nVisit the Services section for full details.",
    bm: "Kami menawarkan 5 perkhidmatan utama:\n• Kerja Kejuruteraan Elektrik\n• Kerja Kejuruteraan Awam\n• Kerja Kejuruteraan Mekanikal\n• Pembekalan (peralatan elektrik, kabel, aksesori & bahan berkaitan)\n• Perkhidmatan Pembersihan\n\nLihat bahagian Perkhidmatan untuk butiran penuh.",
    keywords: ["service", "services", "what do you do", "offer", "perkhidmatan", "buat apa", "tawarkan", "kerja apa"],
  },
  cidb: {
    en: "Yes — we are registered with CIDB (G1), registration no. 0120240813-WP141677, covering grades B – BO4, CE – CE21, and ME – M15.",
    bm: "Ya — kami berdaftar dengan CIDB (G1), no. pendaftaran 0120240813-WP141677, meliputi gred B – BO4, CE – CE21, dan ME – M15.",
    keywords: ["cidb", "g1", "grade", "gred", "registration cidb", "pendaftaran cidb"],
  },
  ssm: {
    en: "Our SSM registration number is 201903136886 (SA0516846-P). We were established on 10 May 2019.",
    bm: "No. pendaftaran SSM kami ialah 201903136886 (SA0516846-P). Kami ditubuhkan pada 10 Mei 2019.",
    keywords: ["ssm", "company registration", "pendaftaran syarikat", "established", "ditubuhkan"],
  },
  kkm: {
    en: "We are registered with the Ministry of Finance Malaysia (KKM), registration no. 357-0002409681.",
    bm: "Kami berdaftar dengan Kementerian Kewangan Malaysia (KKM), no. pendaftaran 357-0002409681.",
    keywords: ["kkm", "kementerian kewangan", "ministry of finance", "mof"],
  },
  quote: {
    en: "To get a quote:\n1) Scroll to the Contact section\n2) Fill in the enquiry form\n3) Or call 017-367 0403 / WhatsApp us\n4) Or email zulhaiqalresources01@gmail.com\n\nWe usually respond within 1 business day.",
    bm: "Untuk dapatkan sebut harga:\n1) Pergi ke bahagian Hubungi\n2) Isi borang pertanyaan\n3) Atau hubungi 017-367 0403 / WhatsApp kami\n4) Atau e-mel zulhaiqalresources01@gmail.com\n\nKami biasanya membalas dalam 1 hari bekerja.",
    keywords: ["quote", "quotation", "price", "pricing", "cost", "how much", "sebut harga", "harga", "berapa", "kos"],
  },
  contact: {
    en: "You can reach us at:\n📞 017-367 0403\n✉️ zulhaiqalresources01@gmail.com\n📍 Menara Arina Uniti, Unit 12-01A, Tingkat 12, Jalan Raja Muda Abdul Aziz, Kampung Bharu, 50300 Kuala Lumpur",
    bm: "Anda boleh hubungi kami di:\n📞 017-367 0403\n✉️ zulhaiqalresources01@gmail.com\n📍 Menara Arina Uniti, Unit 12-01A, Tingkat 12, Jalan Raja Muda Abdul Aziz, Kampung Bharu, 50300 Kuala Lumpur",
    keywords: ["contact", "phone", "email", "call", "reach", "hubungi", "telefon", "nombor", "emel", "alamat"],
  },
  address: {
    en: "Our office is at Menara Arina Uniti, Unit 12-01A, Tingkat 12, Jalan Raja Muda Abdul Aziz, Kampung Bharu, 50300 Kuala Lumpur.",
    bm: "Pejabat kami terletak di Menara Arina Uniti, Unit 12-01A, Tingkat 12, Jalan Raja Muda Abdul Aziz, Kampung Bharu, 50300 Kuala Lumpur.",
    keywords: ["address", "location", "where", "office", "alamat", "lokasi", "di mana", "pejabat"],
  },
  hours: {
    en: "We're typically available Monday–Friday, 9am–6pm, and Saturday 9am–1pm. For urgent matters, WhatsApp 017-367 0403 anytime.",
    bm: "Kami biasanya tersedia Isnin–Jumaat, 9 pagi–6 petang, dan Sabtu 9 pagi–1 tengah hari. Untuk perkara mendesak, WhatsApp 017-367 0403 bila-bila masa.",
    keywords: ["hours", "open", "time", "operating", "waktu", "buka", "operasi", "jam"],
  },
  electrical: {
    en: "Yes — electrical wiring is our core specialisation. We handle industrial, commercial and residential wiring, plus supply of cables, switches, panels and accessories.",
    bm: "Ya — pendawaian elektrik ialah pengkhususan utama kami. Kami mengendalikan pendawaian industri, komersial dan kediaman, serta membekal kabel, suis, panel dan aksesori.",
    keywords: ["electrical", "wiring", "electric", "panel", "cable", "elektrik", "pendawaian", "kabel"],
  },
  civil: {
    en: "We handle civil works including renovation, minor construction, and structural maintenance.",
    bm: "Kami mengendalikan kerja sivil termasuk ubah suai, pembinaan kecil, dan penyelenggaraan struktur.",
    keywords: ["civil", "renovation", "construction", "sivil", "ubah suai", "pembinaan"],
  },
  mechanical: {
    en: "We provide installation and maintenance of mechanical systems for various building types.",
    bm: "Kami menyediakan pemasangan dan penyelenggaraan sistem mekanikal untuk pelbagai jenis bangunan.",
    keywords: ["mechanical", "mekanikal", "system", "sistem"],
  },
  cleaning: {
    en: "Yes — we provide professional cleaning services for commercial and industrial spaces.",
    bm: "Ya — kami menyediakan perkhidmatan pembersihan profesional untuk ruang komersial dan industri.",
    keywords: ["cleaning", "clean", "pembersihan", "cuci", "bersih"],
  },
  bank: {
    en: "Our bank account for payments: CIMB Bank — 8604662686 (ZULHAIQAL RESOURCES).",
    bm: "Akaun bank untuk pembayaran: CIMB Bank — 8604662686 (ZULHAIQAL RESOURCES).",
    keywords: ["bank", "payment", "account", "transfer", "akaun", "bayaran", "pembayaran"],
  },
  mission: {
    en: "Mission: To execute all works successfully according to the time, cost and quality standards set by our clients.\n\nVision: To become one of Malaysia's leading companies contributing to the nation's economic income in the construction and electrical sectors.",
    bm: "Misi: Menjalankan segala kerja dengan jayanya mengikut ketetapan masa, kos dan kualiti yang ditetapkan oleh klien.\n\nVisi: Menjadi salah sebuah syarikat utama di Malaysia yang menyumbang kepada pendapatan ekonomi negara dalam bidang pembinaan dan elektrikal.",
    keywords: ["mission", "vision", "misi", "visi", "goal", "matlamat"],
  },
  about: {
    en: "ZULHAIQAL RESOURCES is a Bumiputera company established on 10 May 2019, operating in Kuala Lumpur. We are registered with SSM, CIDB (G1) and KKM, active in electrical, mechanical, civil, supply and cleaning services.",
    bm: "ZULHAIQAL RESOURCES ialah syarikat Bumiputera yang ditubuhkan pada 10 Mei 2019, beroperasi di Kuala Lumpur. Kami berdaftar dengan SSM, CIDB (G1) dan KKM, aktif dalam bidang elektrik, mekanikal, sivil, pembekalan dan pembersihan.",
    keywords: ["about", "company", "who are you", "tentang", "syarikat", "siapa"],
  },
  fallback: {
    en: "I'm not sure about that yet. 🤔\n\nYou can ask me about:\n• Services we offer\n• CIDB / SSM / KKM registration\n• Getting a quote\n• Contact & office location\n\nOr call us directly at 017-367 0403.",
    bm: "Saya belum pasti tentang itu. 🤔\n\nAnda boleh tanya saya tentang:\n• Perkhidmatan kami\n• Pendaftaran CIDB / SSM / KKM\n• Sebut harga\n• Hubungan & lokasi pejabat\n\nAtau hubungi kami terus di 017-367 0403.",
    keywords: [],
  },
  greetings: {
    en: "Hello! 👋 How can I help you today? Ask me about our services, registration, or how to get a quote.",
    bm: "Hai! 👋 Bagaimana saya boleh bantu anda hari ini? Tanya tentang perkhidmatan, pendaftaran atau cara dapatkan sebut harga.",
    keywords: ["hi", "hello", "hey", "good morning", "good afternoon", "hai", "helo", "selamat"],
  },
  thanks: {
    en: "You're welcome! 😊 Is there anything else I can help with?",
    bm: "Sama-sama! 😊 Ada lagi yang boleh saya bantu?",
    keywords: ["thanks", "thank you", "terima kasih", "tq"],
  },
  bye: {
    en: "Goodbye! Feel free to reach out anytime at 017-367 0403. 👋",
    bm: "Selamat tinggal! Hubungi kami bila-bila masa di 017-367 0403. 👋",
    keywords: ["bye", "goodbye", "selamat tinggal", "ok thanks"],
  },
};

// Match user message to a knowledge entry
function getAnswer(message, lang) {
  const text = message.toLowerCase().trim();
  if (!text) return KNOWLEDGE.fallback[lang];

  // Direct keyword hits — longest matches first
  let bestMatch = null;
  let bestScore = 0;

  for (const [key, entry] of Object.entries(KNOWLEDGE)) {
    if (!entry.keywords || entry.keywords.length === 0) continue;
    for (const kw of entry.keywords) {
      if (text.includes(kw.toLowerCase())) {
        const score = kw.length;
        if (score > bestScore) {
          bestScore = score;
          bestMatch = key;
        }
      }
    }
  }

  if (bestMatch) return KNOWLEDGE[bestMatch][lang];
  return KNOWLEDGE.fallback[lang];
}

// -------------------------------------------------------------
// Component
// -------------------------------------------------------------
export default function AIAssistant() {
  const { t, lang } = useLanguage();
  const a = t.assistant;

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(() => [{ role: "assistant", content: a.greeting }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showQuick, setShowQuick] = useState(true);

  const listRef = useRef(null);
  const inputRef = useRef(null);
  const greetingRef = useRef(a.greeting);
  const abortRef = useRef(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  // Reset greeting when language changes
  useEffect(() => {
    if (greetingRef.current && messages[0].role === "assistant" && messages[0].content === greetingRef.current) {
      // Update the very first greeting if the user hasn't chatted yet
      setMessages((prev) => [{ role: "assistant", content: a.greeting }, ...prev.slice(1)]);
      greetingRef.current = a.greeting;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  // Focus the input on desktop only; mobile keyboards add paint work to the tap
  useEffect(() => {
    if (open && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const id = requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
      return () => cancelAnimationFrame(id);
    }
  }, [open]);

  // Auto-scroll to bottom when messages change or typing state changes
  useEffect(() => {
    if (!open || !listRef.current) return;
    listRef.current.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: messages.length <= 1 || typing ? "auto" : "smooth",
    });
  }, [messages, typing, open]);

  const sendMessage = async (text) => {
    const trimmed = text.trim().slice(0, 600);
    if (!trimmed || typing) return;

    const userMsg = { role: "user", content: trimmed };
    const conversation = [...messages, userMsg].slice(-8).map(({ role, content }) => ({ role, content }));
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setShowQuick(false);
    setTyping(true);

    const controller = new AbortController();
    abortRef.current = controller;
    const minWait = new Promise((resolve) => setTimeout(resolve, 350));

    let reply = null;
    try {
      const [res] = await Promise.all([
        fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lang, messages: conversation }),
          signal: controller.signal,
        }),
        minWait,
      ]);
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.reply === "string" && data.reply.trim()) reply = data.reply.trim();
      }
    } catch {
      // Offline or request aborted — fall back to the built-in knowledge base
    } finally {
      abortRef.current = null;
    }

    if (controller.signal.aborted) return;

    setMessages((prev) => [...prev, { role: "assistant", content: reply || getAnswer(trimmed, lang) }]);
    setTyping(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleQuickReply = (text) => {
    sendMessage(text);
  };

  const handleReset = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setTyping(false);
    setMessages([{ role: "assistant", content: a.greeting }]);
    greetingRef.current = a.greeting;
    setShowQuick(true);
    setInput("");
  };

  return (
    <>
      {/* Floating button — bottom-left so it doesn't collide with WhatsApp on bottom-right */}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? a.close : a.open}
        className={`fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-black text-white shadow-2xl ring-4 ring-brand-red/20 transition-[transform,opacity,background-color] duration-200 hover:scale-105 hover:bg-brand-red ${
          open ? "rotate-90 scale-0 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <Sparkles size={24} />
      </button>

      {/* Chat panel */}
      <div
        className={`fixed bottom-5 left-5 z-50 flex h-[min(560px,calc(100vh-2.5rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10 transition-[opacity,transform] duration-200 ${
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-95 opacity-0"
        }`}
        role="dialog"
        aria-label={a.title}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-gradient-to-r from-brand-black to-brand-dark px-4 py-3 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red">
              <Bot size={20} />
            </div>
            <div>
              <p className="text-sm font-extrabold leading-tight">{a.title}</p>
              <p className="text-[11px] text-gray-300">{a.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={handleReset}
              className="rounded-full p-1.5 text-gray-300 transition hover:bg-white/10 hover:text-white"
              aria-label="Reset chat"
              title="Reset chat"
            >
              <RotateCcw size={16} />
            </button>
            <button
              onClick={() => setOpen(false)}
              className="rounded-full p-1.5 text-gray-300 transition hover:bg-white/10 hover:text-white"
              aria-label={a.close}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={listRef}
          className="flex-1 space-y-3 overflow-y-auto bg-brand-light px-4 py-4"
        >
          {messages.map((m, i) => (
            <ChatMessage key={i} role={m.role} content={m.content} />
          ))}

          {typing && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 text-sm text-gray-500 ring-1 ring-black/5">
                <span className="inline-flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand-red [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand-red [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand-red" />
                </span>
              </div>
            </div>
          )}

          {showQuick && messages.length <= 1 && (
            <div className="pt-2">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                Suggested
              </p>
              <div className="flex flex-wrap gap-2">
                {a.quickReplies.map((qr) => (
                  <button
                    key={qr}
                    onClick={() => handleQuickReply(qr)}
                    className="rounded-full border border-brand-red/30 bg-white px-3 py-1.5 text-xs font-semibold text-brand-red transition hover:bg-brand-red hover:text-white"
                  >
                    {qr}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-black/5 bg-white px-3 py-3"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={a.placeholder}
            disabled={typing}
            className="flex-1 rounded-full border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 disabled:bg-gray-50"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            aria-label={a.send}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-red text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send size={16} />
          </button>
        </form>

        {/* Footer disclaimer */}
        <div className="border-t border-black/5 bg-gray-50 px-4 py-2 text-center text-[10px] text-gray-400">
          {a.disclaimer}
        </div>
      </div>
    </>
  );
}