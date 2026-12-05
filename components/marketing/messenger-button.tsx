import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/company";

/** Floating inquiry button — opens the Futex Facebook Messenger chat. */
export function MessengerButton() {
  return (
    <a
      href={COMPANY.messenger}
      target="_blank"
      rel="noreferrer"
      aria-label="Inquire now — message us on Facebook Messenger"
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-4 z-50 flex items-center gap-3 rounded-full bg-[#3a76ea] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-black/25 transition-colors hover:bg-[#2f69da] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2.25} />
      Inquire now! Message us.
    </a>
  );
}
