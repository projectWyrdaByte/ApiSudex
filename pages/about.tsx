import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import beeing from "./images/beeing.jpg";
import relation from "./images/handshake.png";
import high_quality from "./images/high-quality.png";
import innovation from "./images/innovation.png";
import quality from "./images/quality.png";
import Footer from "./components/Footer";
import { getTranslatedContent } from "./components/TranslateRoToRu";
import useLanguage from "../public/LanguageContext";

const About = () => {
  const { language } = useLanguage();
  const content = getTranslatedContent(language);

  const reasons = [
    { icon: quality, title: content.title_about1, text: content.data_about1 },
    {
      icon: high_quality,
      title: content.title_about2,
      text: content.data_about2,
    },
    {
      icon: innovation,
      title: content.title_about3,
      text: content.data_about3,
    },
    { icon: relation, title: content.title_about4, text: content.data_about4 },
  ];

  return (
    <>
      <Head>
        <title>Despre Noi - ApiSudex</title>
        <meta
          name="description"
          content="ApiSudex este un producător de stupi din Comrat, Moldova, cu 14 ani de experiență în apicultură. Află cum lucrăm și de ce să ne alegi."
        />
      </Head>
      <main id="content" className="page py-10 sm:py-14">
        <h1 className="heading">{content.Nav3}</h1>
        <p className="mt-4 max-w-prose text-lg">
          {content.Desc_about1} {content.Desc_about2}
        </p>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <Image
            src={beeing}
            alt=""
            sizes="(min-width: 1024px) 550px, 100vw"
            className="rounded-xl"
          />
          <div className="max-w-prose space-y-4 leading-relaxed">
            <p>{content.Desc_about3}</p>
            <p>{content.Desc_about4}</p>
            <Link href="/contacte" className="btn-primary">
              {content.Btn_about}
            </Link>
          </div>
        </div>

        <h2 className="heading mt-16">{content.why}</h2>
        <ul className="mt-8 grid gap-4 sm:gap-6 md:grid-cols-2">
          {reasons.map((reason) => (
            <li key={reason.title} className="card p-5 sm:p-6">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-honey-light">
                <Image src={reason.icon} alt="" width={34} height={34} />
              </span>
              <h3 className="mt-4 text-xl font-bold">{reason.title}</h3>
              <p className="mt-2 leading-relaxed">{reason.text}</p>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
};

export default About;
