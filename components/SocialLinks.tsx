import {
  FaFacebookF,
  FaInstagram,
  FaViber,
  FaWhatsapp,
} from "react-icons/fa";
import {
  FACEBOOK_HREF,
  INSTAGRAM_HREF,
  VIBER_HREF,
  whatsappHref,
} from "../lib/contact";

const LINKS = [
  { name: "Facebook", href: FACEBOOK_HREF, Icon: FaFacebookF },
  { name: "Instagram", href: INSTAGRAM_HREF, Icon: FaInstagram },
  { name: "Viber", href: VIBER_HREF, Icon: FaViber },
  { name: "WhatsApp", href: whatsappHref(), Icon: FaWhatsapp },
];

const SocialLinks = () => (
  <ul className="flex gap-3">
    {LINKS.map(({ name, href, Icon }) => (
      <li key={name}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-dark_purple bg-white text-dark_purple transition-colors hover:bg-dark_purple hover:text-white"
        >
          <Icon size={22} aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
