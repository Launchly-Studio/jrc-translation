import { getTranslations } from "next-intl/server";
import EnhanceClient from "./EnhanceClient";
import { CONTACT } from "@/lib/contact";

// Reads the few words the browser code needs from the message files, on the server, and hands them over.
export default async function Enhance() {
  const t = await getTranslations("quoteForm");
  return (
    <EnhanceClient
      wa={CONTACT.whatsapp}
      quote={{ heading: t("heading"), name: t("name"), phone: t("phone"), email: t("email"), service: t("service"), languages: t("languages"), details: t("details"), emailSubject: t("emailSubject"),
        sending: t("sending"), sent: t("sent"), failed: t("failed") }}
    />
  );
}
