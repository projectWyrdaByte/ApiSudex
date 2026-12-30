import Head from "next/head";
import Footer from "./components/Footer";
import EmailForm from "./components/EmailForm";
import OrderButtons from "../components/OrderButtons";
import { getTranslatedContent } from "./components/TranslateRoToRu";
import useLanguage from "../public/LanguageContext";
import { PHONE_DISPLAY } from "../lib/contact";

const Contact = () => {
  const { language } = useLanguage();
  const content = getTranslatedContent(language);

  return (
    <>
      <Head>
        <title>Contacte - ApiSudex</title>
        <meta
          name="description"
          content="Contactează ApiSudex la +373 76 723 462, prin WhatsApp, Viber sau email. Ne găsești pe str. Tretiacova 129, Comrat, Moldova."
        />
      </Head>
      <main id="content" className="page py-10 sm:py-14">
        <h1 className="heading">{content.Btn_about}</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div>
              <p className="mb-4 text-lg">
                {content.Order_help}{" "}
                <strong className="whitespace-nowrap">{PHONE_DISPLAY}</strong>
              </p>
              <OrderButtons />
            </div>
            <iframe
              title={content.Map}
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2191.6413154079637!2d28.62833713850771!3d46.303605006470754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNDbCsDE4JzEyLjciTiAyOMKwMzcnNDIuMyJF!5e0!3m2!1sen!2s!4v1692481297652!5m2!1sen!2s"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-[320px] w-full flex-1 rounded-xl border border-honey-line"
            ></iframe>
          </div>
          <EmailForm />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
