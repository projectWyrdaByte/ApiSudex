import { FaPhoneAlt, FaViber, FaWhatsapp } from "react-icons/fa";
import useLanguage from "../public/LanguageContext";
import { getTranslatedContent } from "../pages/components/TranslateRoToRu";
import { PHONE_HREF, VIBER_HREF, whatsappHref } from "../lib/contact";

/** Call / WhatsApp / Viber. WhatsApp opens with `message` already typed. */
const OrderButtons = ({
  message,
  className = "",
}: {
  message?: string;
  className?: string;
}) => {
  const { language } = useLanguage();
  const content = getTranslatedContent(language);

  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a href={PHONE_HREF} className="btn-primary flex-1 whitespace-nowrap">
        <FaPhoneAlt aria-hidden="true" />
        {content.Call}
      </a>
      <a
        href={whatsappHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary flex-1"
      >
        <FaWhatsapp aria-hidden="true" size={20} />
        WhatsApp
      </a>
      <a
        href={VIBER_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary flex-1"
      >
        <FaViber aria-hidden="true" size={20} />
        Viber
      </a>
    </div>
  );
};

export default OrderButtons;
