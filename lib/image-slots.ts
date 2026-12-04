// Every picture the office can replace in the dashboard ("Pictures"), with the file it starts as.
// A slot may have a separate Arabic version (`ar`); `sm` files are smaller copies for phones,
// used until the picture is replaced (then the new picture is used on phones too).
export type ImageSlot = {
  key: string;
  label: string;
  page: string;
  en: string;
  enSm?: string;
  ar?: string;
  arSm?: string;
};

const banner = (key: string, page: string, base: string): ImageSlot => ({
  key,
  page,
  label: "Top banner",
  en: `/assets/${base}.webp`,
  enSm: `/assets/${base}-sm.webp`,
  ar: `/assets/${base}-rtl.webp`,
  arSm: `/assets/${base}-rtl-sm.webp`,
});
const single = (key: string, page: string, label: string, path: string, sm?: string): ImageSlot => ({ key, page, label, en: path, enSm: sm });

export const IMAGE_SLOTS: ImageSlot[] = [
  { key: "homeSlide1", page: "Home", label: "Slideshow picture 1", en: "/assets/hero-certified-client.webp", enSm: "/assets/hero-certified-client-sm.webp", ar: "/assets/hero-certified-client-ar-v2.webp", arSm: "/assets/hero-certified-client-ar-v2-sm.webp" },
  { key: "homeSlide2", page: "Home", label: "Slideshow picture 2", en: "/assets/hero-interpreters.webp", enSm: "/assets/hero-interpreters-sm.webp", ar: "/assets/hero-interpreters-rtl.webp", arSm: "/assets/hero-interpreters-rtl-sm.webp" },
  { key: "homeSlide3", page: "Home", label: "Slideshow picture 3", en: "/assets/hero-military-team.webp", enSm: "/assets/hero-military-team-sm.webp", ar: "/assets/hero-military-team-rtl.webp", arSm: "/assets/hero-military-team-rtl-sm.webp" },
  single("homeLanguages", "Home", "Logo with languages", "/assets/jrc-logo-languages-r6.webp"),
  single("homeStampCertified", "Home", "Certified translation stamp", "/assets/stamp-certified-translation.webp"),
  single("homeStampSworn", "Home", "Sworn translation stamp", "/assets/stamp-sworn-translation.webp"),
  single("homeMilitaryBackground", "Home & Services", "Military section background", "/assets/hero-3.webp"),
  single("homeMilitaryPhoto", "Home & Services", "Military section photo", "/assets/military-sand-table-briefing.webp"),
  single("homeOffice", "Home", "Office entrance", "/assets/office-entrance.webp"),
  single("clientActed", "Home – clients", "ACTED logo", "/assets/clients/acted.webp"),
  single("clientGam", "Home – clients", "Greater Amman Municipality logo", "/assets/clients/gam.webp"),
  single("clientModee", "Home – clients", "Ministry of Digital Economy logo", "/assets/clients/modee.webp"),
  single("clientMop", "Home – clients", "Ministry of Planning logo", "/assets/clients/mop.webp"),
  single("clientPsd", "Home – clients", "Public Security Directorate logo", "/assets/clients/psd.webp"),
  single("clientState", "Home – clients", "ATA Program logo", "/assets/clients/state.webp"),
  banner("aboutBanner", "About", "banner-about-team"),
  single("aboutPhoto", "About", "Photo beside the text", "/assets/about-translation.webp"),
  banner("servicesBanner", "Services", "banner-services-desk"),
  banner("certifiedBanner", "Certified Translation", "banner-certified-stamp"),
  banner("interpretationBanner", "Interpretation Services", "banner-interpretation-meeting"),
  banner("militaryBanner", "Military Interpretation", "banner-military-field"),
  banner("avsecBanner", "AVSEC & QHSE Training", "banner-avsec-qhse-booth"),
  banner("visaBanner", "Visa & Immigration", "banner-visa"),
  banner("electronicBanner", "Electronic Services", "banner-electronic-services"),
  banner("languagesBanner", "Languages", "banner-languages-meeting"),
  banner("faqBanner", "FAQ", "banner-faq-desk"),
  banner("blogBanner", "Blog (list page)", "banner-blog-desk"),
  single("contactBanner", "Contact", "Top banner", "/assets/banner-contact.webp"),
];
