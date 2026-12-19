import { useEffect, useState } from "react";
import { X } from "lucide-react";
import whatsappIcon from "@/assets/whatsapp-icon.png";
import { trackGadsWhatsAppClick } from "@/lib/gadsTracking";

const WA_URL = "https://wa.me/256792085773?text=Hello%20InnerSpark%2C%20I%27d%20like%20to%20talk%20to%20someone";
const DISMISS_KEY = "wa_popup_dismissed";

const FloatingWhatsApp = ({ hideInvitation = false }: { hideInvitation?: boolean }) => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(DISMISS_KEY)) return;
    const t = setTimeout(() => setShowPopup(true), 5000);
    return () => clearTimeout(t);
  }, []);

  const dismiss = () => {
    setShowPopup(false);
    sessionStorage.setItem(DISMISS_KEY, "1");
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-2 max-md:bottom-24 max-md:left-4">
      {showPopup && !hideInvitation && (
        <div role="dialog" aria-label="Chat with us on WhatsApp" className="relative w-64 rounded-2xl bg-background border border-border shadow-xl p-4 animate-in fade-in slide-in-from-bottom-2">
          <button onClick={dismiss} aria-label="Close" className="absolute top-2 right-2 text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
          <p className="font-semibold text-sm text-foreground pr-5">Prefer WhatsApp? 👋</p>
          <p className="text-xs text-muted-foreground mt-1">Chat with our team now on +256 792 085 773 to book or ask a question.</p>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => { trackGadsWhatsAppClick("floating_popup"); dismiss(); }}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white text-sm font-semibold py-2 hover:bg-[#1ebe5b]"
          >
            Chat on WhatsApp
          </a>
        </div>
      )}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackGadsWhatsAppClick("floating_widget")}
        className="flex items-center gap-2 rounded-full bg-[#25D366] text-white pl-2 pr-4 py-2 shadow-lg hover:shadow-xl hover:scale-105 transition-all"
        aria-label="Chat on WhatsApp"
      >
        <img src={whatsappIcon} alt="" className="w-8 h-8 object-contain" />
        <span className="text-sm font-semibold">WhatsApp us</span>
      </a>
    </div>
  );
};

export default FloatingWhatsApp;
