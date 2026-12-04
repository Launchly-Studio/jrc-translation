// The office's contact details, edited in the dashboard (Contact details) and kept in content/settings/contact.json.
// Everything that shows a phone number, WhatsApp link, email, map or social link reads it from here.
import data from "@/content/settings/contact.json";

const digits = (s: string) => s.replace(/[^\d]/g, "");

export const CONTACT = {
  /** As shown on the site, e.g. +962-776053228 */
  phone: data.phone,
  /** For tel: links and search engines, e.g. +962776053228 */
  phoneIntl: "+" + digits(data.phone),
  telHref: "tel:+" + digits(data.phone),
  /** WhatsApp number as digits only, e.g. 962776053228 */
  whatsapp: digits(data.whatsapp),
  waHref: "https://wa.me/" + digits(data.whatsapp),
  email: data.email,
  mailHref: "mailto:" + data.email,
  mapsLink: data.mapsLink,
  mapEmbed: "https://maps.google.com/maps?q=" + encodeURIComponent(data.mapSearch) + "&z=18&output=embed",
  facebook: data.facebook,
  instagram: data.instagram,
  linkedin: data.linkedin,
};
