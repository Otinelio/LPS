import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

export function WhatsAppButton({
  message,
  className = "btn-gold",
  children = "Contacter via WhatsApp",
}: {
  message: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noreferrer"
      className={className}
    >
      <MessageCircle className="h-4 w-4" />
      {children}
    </a>
  );
}
