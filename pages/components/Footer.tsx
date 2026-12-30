import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import SocialLinks from "../../components/SocialLinks";
import useLanguage from "../../public/LanguageContext";
import { getTranslatedContent } from "./TranslateRoToRu";
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_HREF } from "../../lib/contact";

const Footer = () => {
  const { language } = useLanguage();
  const content = getTranslatedContent(language);
  const heading = "mb-3 font-volkron text-xl font-bold";
  const row = "flex min-h-[44px] items-center gap-3 font-semibold";

  return (
    <footer className="border-t-4 border-honey bg-white">
      <div className="page grid gap-8 py-10 sm:grid-cols-3">
        <div>
          <h2 className={heading}>{content.Contact}</h2>
          <address className="not-italic">
            <p className={row}>
              <FaMapMarkerAlt aria-hidden="true" className="shrink-0" />
              {ADDRESS}
            </p>
            <a href={`mailto:${EMAIL}`} className={`${row} hover:underline`}>
              <FaEnvelope aria-hidden="true" className="shrink-0" />
              {EMAIL}
            </a>
            <a href={PHONE_HREF} className={`${row} hover:underline`}>
              <FaPhoneAlt aria-hidden="true" className="shrink-0" />
              {PHONE_DISPLAY}
            </a>
          </address>
        </div>
        <div>
          <h2 className={heading}>{content.Menu}</h2>
          <ul>
            {[
              ["/", content.Nav1],
              ["/shop", content.Nav2],
              ["/about", content.Nav3],
              ["/contacte", content.Nav4],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className={`${row} hover:underline`}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>{content.Social}</h2>
          <SocialLinks />
        </div>
      </div>
      <div className="page flex items-center justify-between gap-4 border-t border-honey-line py-5 text-sm text-muted">
        <p>{content.Copyright}</p>
        <Image src="/logo.png" alt="" width={44} height={41} />
      </div>
    </footer>
  );
};

export default Footer;
