export default function ChatMessage({ role, content }) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
          isUser
            ? "rounded-br-sm bg-brand-red text-white"
            : "rounded-bl-sm bg-white text-brand-black ring-1 ring-black/5"
        }`}
      >
        {content}
      </div>
    </div>
  );
}