import type { GetServerSideProps } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import Footer from "./components/Footer";
import OrderButtons from "../components/OrderButtons";
import useLanguage from "../public/LanguageContext";
import {
  getTranslatedCategories,
  getTranslatedContent,
} from "./components/TranslateRoToRu";
import { getProduct } from "../lib/catalog";
import { PHONE_HREF, whatsappHref } from "../lib/contact";

interface Props {
  id: number | null;
}

// Rendered per request so each product has its own title and description in
// the HTML that search engines and link previews read.
export const getServerSideProps: GetServerSideProps<Props> = async ({
  query,
  res,
}) => {
  const id = Number(query.id);
  if (!getProduct(id, "ro")) {
    res.statusCode = 404;
    return { props: { id: null } };
  }
  return { props: { id } };
};

const choiceClass = (active: boolean) =>
  `min-h-[48px] rounded-lg border-2 px-4 py-2 text-left font-semibold transition-colors ${
    active
      ? "border-dark_purple bg-dark_purple text-white"
      : "border-[#77798a] bg-white hover:bg-honey-light"
  }`;

export default function ProductPage({ id }: Props) {
  // A new key resets the chosen part and photo when the product changes.
  return id === null ? <NotFound /> : <ProductDetails key={id} id={id} />;
}

function NotFound() {
  const { language } = useLanguage();
  const content = getTranslatedContent(language);

  return (
    <>
      <Head>
        <title>{`${content.NoN} - ApiSudex`}</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main id="content" className="page py-20 text-center">
        <h1 className="heading">{content.NoN}</h1>
        <p className="mb-8 mt-4">{content.NonP}</p>
        <Link href="/shop" className="btn-primary">
          {content.Hero_cta}
        </Link>
      </main>
      <Footer />
    </>
  );
}

function ProductDetails({ id }: { id: number }) {
  const { language } = useLanguage();
  const content = getTranslatedContent(language);
  const [partIndex, setPartIndex] = useState(0);
  const [optionIndex, setOptionIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);

  const product = getProduct(id, language)!;
  const category = getTranslatedCategories(language).find(
    (item) => item.id === product.categoryId
  );
  const part = product.parts[partIndex];
  const option = part?.options[optionIndex];

  const images = option?.images.length ? option.images : [product.image];
  const image = images[imageIndex] ?? images[0];
  const description = option?.description || product.description;
  const price = (option ? option.price : product.price) ?? content.On_request;

  const optionTitle = {
    material: content.Step_material,
    height: content.Step_height,
    type: content.Step_type,
  };

  const choice = [product.name, part?.name, option?.name]
    .filter(Boolean)
    .join(", ");
  const message = `${content.Wa_hello} ${choice} (${price}).`;

  const selectPart = (index: number) => {
    setPartIndex(index);
    setOptionIndex(0);
    setImageIndex(0);
  };
  const selectOption = (index: number) => {
    setOptionIndex(index);
    setImageIndex(0);
  };

  const summary = [
    product.name,
    product.parts.map((item) => item.name).join(", "),
  ]
    .filter(Boolean)
    .join(": ");
  const metaDescription = `${summary}. ${
    product.description || content.Order_help
  }`;

  return (
    <>
      <Head>
        <title>{`${product.name} - ApiSudex`}</title>
        <meta name="description" content={metaDescription} />
      </Head>
      <main id="content" className="page py-6 sm:py-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 font-semibold">
            <li>
              <Link
                href="/shop"
                className="inline-flex min-h-[44px] items-center underline"
              >
                {content.Nav2}
              </Link>
            </li>
            {category && (
              <li className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <Link
                  href={`/shop?categoryId=${category.id}`}
                  className="inline-flex min-h-[44px] items-center underline"
                >
                  {category.translations.denumire}
                </Link>
              </li>
            )}
          </ol>
        </nav>

        <div className="mt-4 grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
          <div>
            <div className="card relative h-64 sm:h-[420px]">
              <Image
                src={image}
                alt={choice}
                fill
                priority
                sizes="(min-width: 1024px) 550px, 100vw"
                className="object-contain p-6"
              />
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-3">
                {images.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setImageIndex(index)}
                    aria-label={`${content.Photo} ${index + 1}`}
                    aria-pressed={src === image}
                    className={`relative h-20 w-20 rounded-lg border-2 bg-white sm:h-24 sm:w-24 ${
                      src === image
                        ? "border-dark_purple"
                        : "border-honey-line hover:border-honey"
                    }`}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-contain p-2"
                    />
                  </button>
                ))}
              </div>
            )}
            {option?.samplePhoto && (
              <p className="mt-3 text-sm text-muted">{content.Photo_note}</p>
            )}
          </div>

          <div className="card p-5 sm:p-8">
            <h1 className="font-volkron text-3xl font-bold sm:text-4xl">
              {product.name}
            </h1>
            {product.price && product.parts.length > 0 && (
              <p className="mt-2 text-lg font-bold">{product.price}</p>
            )}

            {product.parts.length > 0 && (
              <fieldset className="mt-6">
                <legend className="mb-2 font-bold">
                  1.{" "}
                  {product.hasComponents
                    ? content.Step_part
                    : content.Step_variant}
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {product.parts.map((item, index) => (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={index === partIndex}
                      onClick={() => selectPart(index)}
                      className={choiceClass(index === partIndex)}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {part?.optionKind && (
              <fieldset className="mt-6">
                <legend className="mb-2 font-bold">
                  2. {optionTitle[part.optionKind]}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {part.options.map((item, index) => (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={index === optionIndex}
                      onClick={() => selectOption(index)}
                      className={choiceClass(index === optionIndex)}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {description && (
              <div className="mt-6">
                <h2 className="font-bold">{content.Descriere}</h2>
                <p className="mt-1 leading-relaxed">{description}</p>
              </div>
            )}

            <div className="mt-6 border-t border-honey-line pt-5">
              <p className="font-bold">{content.Price}</p>
              <p
                aria-live="polite"
                aria-atomic="true"
                className="flex flex-wrap items-baseline gap-3"
              >
                <span className="text-3xl font-extrabold">{price}</span>
                {option?.oldPrice && (
                  <span className="text-lg text-muted">
                    <span className="sr-only">{content.Old_price}: </span>
                    <s>{option.oldPrice}</s>
                  </span>
                )}
              </p>
              {product.hasComponents && (
                <p className="mt-1 text-sm text-muted">{content.Part_note}</p>
              )}
            </div>

            <OrderButtons message={message} className="mt-5" />
          </div>
        </div>
      </main>

      <Footer />

      {/* Mobile order bar; the spacer keeps it from covering the footer. */}
      <div className="h-24 bg-white lg:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-honey-line bg-white shadow-[0_-4px_12px_rgba(43,44,61,0.12)] lg:hidden">
        <div className="page flex items-center gap-2 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <p className="mr-auto text-lg font-extrabold leading-tight">
            {price}
          </p>
          <a
            href={whatsappHref(message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="btn-secondary px-4"
          >
            <FaWhatsapp aria-hidden="true" size={22} />
          </a>
          <a href={PHONE_HREF} className="btn-primary">
            <FaPhoneAlt aria-hidden="true" />
            {content.Call_short}
          </a>
        </div>
      </div>
    </>
  );
}
