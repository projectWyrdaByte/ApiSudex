import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Footer from "./components/Footer";
import Categorii from "./components/categorii";
import ProductCard from "../components/ProductCard";
import { getTranslatedContent } from "./components/TranslateRoToRu";
import useLanguage from "../public/LanguageContext";
import { getProducts } from "../lib/catalog";

export default function Home() {
  const { language } = useLanguage();
  const content = getTranslatedContent(language);

  return (
    <>
      <Head>
        <title>Stupi și inventar apicol - ApiSudex</title>
        <meta
          name="description"
          content="ApiSudex produce stupi verticali și orizontali, nuclee, rame și accesorii apicole în Comrat, Moldova. 14 ani de experiență în apicultură."
        />
      </Head>
      <main id="content">
        <section className="page grid items-center gap-6 py-10 md:grid-cols-2 md:py-16">
          <div>
            <h1 className="font-volkron text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {content.Hero_title}
            </h1>
            <p className="mt-5 max-w-prose text-lg">{content.Hero_text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/shop" className="btn-primary">
                {content.Hero_cta}
              </Link>
              <Link href="/contacte" className="btn-secondary">
                {content.Btn_about}
              </Link>
            </div>
          </div>
          <div className="relative mx-auto h-72 w-full sm:h-96 lg:h-[460px]">
            <Image
              src="/images/stup_10_rame.png"
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 550px, 100vw"
              className="object-contain"
            />
          </div>
        </section>

        <section
          aria-labelledby="popular-title"
          className="bg-dark_purple py-12 sm:py-16"
        >
          <div className="page">
            <h2
              id="popular-title"
              className="font-volkron text-3xl font-bold text-white sm:text-4xl"
            >
              {content.Popular}
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-4">
              {getProducts(language)
                .slice(0, 4)
                .map((product) => (
                  <li key={product.id}>
                    <ProductCard product={product} />
                  </li>
                ))}
            </ul>
          </div>
        </section>

        <Categorii />
      </main>
      <Footer />
    </>
  );
}
