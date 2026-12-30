import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import Footer from "./components/Footer";
import ProductCard from "../components/ProductCard";
import banner from "./images/bee banner.jpg";
import useLanguage from "../public/LanguageContext";
import {
  getTranslatedCategories,
  getTranslatedContent,
} from "./components/TranslateRoToRu";
import { getProducts } from "../lib/catalog";

const Shop = () => {
  const router = useRouter();
  const { language } = useLanguage();
  const content = getTranslatedContent(language);
  const categories = getTranslatedCategories(language);

  const selected = categories.find(
    (category) => category.id === Number(router.query.categoryId)
  );
  const products = getProducts(language).filter(
    (product) => !selected || product.categoryId === selected.id
  );
  const title = selected ? selected.translations.denumire : content.All;

  const filters = [
    { id: 0, label: content.All_short, href: "/shop" },
    ...categories.map((category) => ({
      id: category.id,
      label: category.translations.denumire,
      href: `/shop?categoryId=${category.id}`,
    })),
  ];

  return (
    <>
      <Head>
        <title>{`${title} - ApiSudex`}</title>
        <meta
          name="description"
          content="Stupi, nuclee, rame, căldări, faguri și sirop pentru albine de la ApiSudex. Vezi prețurile și comandă prin telefon, WhatsApp sau Viber."
        />
      </Head>
      <main id="content">
        <div className="relative flex min-h-[180px] items-center overflow-hidden sm:min-h-[260px]">
          <Image
            src={banner}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-dark_purple/70" />
          <p className="page relative font-volkron text-2xl font-bold text-white sm:text-4xl">
            {content.Slide0} {content.Slide1}
          </p>
        </div>

        <div className="page py-10 sm:py-14">
          <h1 className="heading" aria-live="polite">
            {title}
          </h1>
          <nav aria-label={content.Filter} className="mt-5">
            <ul className="flex flex-wrap gap-2">
              {filters.map((filter) => {
                const active = filter.id === (selected?.id ?? 0);
                return (
                  <li key={filter.id}>
                    <Link
                      href={filter.href}
                      scroll={false}
                      aria-current={active ? "true" : undefined}
                      className={`inline-flex min-h-[44px] items-center rounded-full border border-dark_purple px-5 font-bold transition-colors ${
                        active
                          ? "bg-dark_purple text-white"
                          : "bg-white hover:bg-honey-light"
                      }`}
                    >
                      {filter.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <h2 className="sr-only">{content.All}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Shop;
