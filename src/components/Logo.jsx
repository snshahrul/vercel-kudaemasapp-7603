export default function Logo({ className = "h-12 w-auto" }) {
  return (
    <img
      src="/logo.png"
      alt=""
      className={`object-contain ${className}`}
     decoding="async" />
  );
}