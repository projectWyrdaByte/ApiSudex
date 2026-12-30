import Image from "next/image";
import Link from "next/link";
import useLanguage from "../public/LanguageContext";
import { getTranslatedContent } from "../pages/components/TranslateRoToRu";
import type { CatalogProduct } from "../lib/catalog";

const ProductCard = ({ product }: { product: CatalogProduct }) => {
  const { language } = useLanguage();
  const content = getTranslatedContent(language);
  const prefix = product.hasComponents ? content.Parts_from : content.From;

  return (
    <Link
      href={`/product?id=${product.id}`}
      className="card group flex h-full flex-col overflow-hidden transition-shadow duration-200 hover:border-honey hover:shadow-lg"
    >
      <div className="relative m-3 aspect-square sm:m-5">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 230px, (min-width: 640px) 30vw, 45vw"
          className="object-contain"
        />
      </div>
      <div className="mt-auto border-t border-honey-line p-3 sm:p-4">
        <h3 className="font-semibold leading-snug group-hover:underline sm:text-lg">
          {product.name}
        </h3>
        <p className="mt-1">
          {product.price || !product.fromPrice ? (
            <span className="text-lg font-bold">
              {product.price ?? content.On_request}
            </span>
          ) : (
            <>
              <span className="text-sm text-muted">{prefix} </span>
              <span className="whitespace-nowrap text-lg font-bold">
                {product.fromPrice}
              </span>
            </>
          )}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
