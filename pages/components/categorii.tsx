import Link from "next/link";
import Image from "next/image";
import useLanguage from "../../public/LanguageContext";
import {
  getTranslatedContent,
  getTranslatedCategories,
} from "./TranslateRoToRu";

const Categorii = () => {
  const { language } = useLanguage();
  const content = getTranslatedContent(language);

  return (
    <section aria-labelledby="categories-title" className="page py-12 sm:py-16">
      <h2 id="categories-title" className="heading">
        {content.Categorii}
      </h2>
      <ul className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-3 sm:gap-6">
        {getTranslatedCategories(language).map((category) => (
          <li key={category.id}>
            <Link
              href={`/shop?categoryId=${category.id}`}
              className="card group flex h-full items-center gap-4 p-4 transition-shadow duration-200 hover:border-honey hover:shadow-lg sm:flex-col sm:p-6"
            >
              <span className="relative h-24 w-24 shrink-0 sm:h-40 sm:w-full">
                <Image
                  src={category.img}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 300px, 96px"
                  className="object-contain"
                />
              </span>
              <span className="text-lg font-bold group-hover:underline">
                {category.translations.denumire}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Categorii;
