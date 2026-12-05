import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/company";

/** Floating "Message us" button — opens the Futex Facebook Messenger chat. */
export function MessengerButton() {
  return (
    <a
      href={COMPANY.messenger}
      target="_blank"
      rel="noreferrer"
      aria-label="Message us on Facebook Messenger"
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-4 z-50 flex items-center gap-2 rounded-full bg-gradient-to-br from-[#00b2ff] to-[#006aff] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/30 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <MessageCircle className="h-5 w-5 fill-white/20" />
      Message us
    </a>
  );
}
