import Link from "next/link";
import { MessageCircleIcon } from "lucide-react";
import type { Dictionary } from "@/i18n";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

export function WhatsAppFab({ dictionary }: { dictionary: Dictionary }) {
  return (
    <Link
      href={whatsappUrl(dictionary.whatsapp.greeting)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${dictionary.whatsapp.label} (${siteConfig.whatsapp.number})`}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 inline-flex size-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:scale-105"
    >
      <MessageCircleIcon className="size-6" aria-hidden="true" />
    </Link>
  );
}
