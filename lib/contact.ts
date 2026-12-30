export const PHONE_DISPLAY = "+373 76 723 462";
export const PHONE_HREF = "tel:+37376723462";
export const EMAIL = "apisudex@gmail.com";
export const ADDRESS = "Tretiacova 129, Comrat, Moldova";
export const VIBER_HREF = "https://msng.link/o?37376723462=vi";
export const FACEBOOK_HREF =
  "https://www.facebook.com/profile.php?id=61550100853168&mibextid=ZbWKwL";
export const INSTAGRAM_HREF = "https://www.instagram.com/apisudex.md/";

export function whatsappHref(message?: string) {
  const base = "https://wa.me/37376723462";
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
