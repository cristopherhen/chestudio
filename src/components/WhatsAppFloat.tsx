import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { STUDIO_CONTACT } from "@/data/studio";

export function WhatsAppFloat() {
  return (
    <a
      href={STUDIO_CONTACT.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chamar no WhatsApp da CH Estúdio Web"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-whatsapp px-4 py-3 text-sm font-semibold text-whatsapp-foreground shadow-whatsapp transition-transform hover:scale-105 hover:bg-whatsapp-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}