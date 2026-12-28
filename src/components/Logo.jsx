export default function Logo({ className = "h-12 w-auto" }) {
  return (
    <img
      src="/logo.png"
      alt="Zulhaiqal Resources"
      className={`object-contain ${className}`}
     decoding="async" />
  );
}