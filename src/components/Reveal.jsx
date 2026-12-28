import { useEffect, useRef, useState } from "react";

// Shared observer to avoid creating one IntersectionObserver per Reveal instance.
let sharedObserver = null;
const listeners = new WeakMap();

function getSharedObserver() {
  if (typeof IntersectionObserver === "undefined") return null;
  if (sharedObserver) return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const cb = listeners.get(entry.target);
        if (cb) {
          cb();
          listeners.delete(entry.target);
          sharedObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  return sharedObserver;
}

// Fades and lifts children into view when they enter the viewport.
export default function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = getSharedObserver();
    if (!observer) {
      setVisible(true);
      return;
    }
    listeners.set(el, () => setVisible(true));
    observer.observe(el);
    return () => {
      listeners.delete(el);
      observer.unobserve(el);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
