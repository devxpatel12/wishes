import { Send } from "lucide-react";
import { birthday } from "@/config/birthday";

const number = birthday.whatsapp.replace(/\D/g, ""); // wa.me wants digits only

/** Opens WhatsApp with the message typed out; she just presses send. */
export function ShareButton({ text, label, className, onClick }: { text: string; label: string; className?: string; onClick?: () => void }) {
  return (
    <a
      href={`https://wa.me/${number}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`inline-flex items-center justify-center ${className ?? ""}`}
    >
      <Send aria-hidden className="mr-2 size-3.5" />
      {label}
      <span className="sr-only"> on WhatsApp</span>
    </a>
  );
}
