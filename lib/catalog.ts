import productsData from "../pages/products.json";

// products.json stores parts as btn1..btn4. A part's choices are either
// opt1..opt3 (materials, priced pret1..pret3) or button1..button3 (sizes/types).
// This module turns that into plain lists the pages can render.

export type OptionKind = "material" | "height" | "type";

export interface Option {
  name: string;
  price: string | null;
  oldPrice: string | null;
  description: string;
  images: string[];
  /** The photo shows a sibling option, because this one has no photo. */
  samplePhoto: boolean;
}

export interface Part {
  name: string;
  optionKind: OptionKind | null;
  options: Option[];
}

export interface CatalogProduct {
  id: number;
  categoryId: number;
  name: string;
  description: string;
  image: string;
  /** Price of the product as a whole, when there is one. */
  price: string | null;
  /** Cheapest part or variant, when there is no overall price. */
  fromPrice: string | null;
  /** True when parts are pieces of a hive rather than variants of one item. */
  hasComponents: boolean;
  parts: Part[];
}

type Raw = Record<string, any>;

const HIVES_CATEGORY = 1;

const imagesOf = (raw: Raw): string[] =>
  [raw.image, raw.image1].filter(Boolean);

function toPart(raw: Raw): Part {
  const nested: Raw[] = [raw.button1, raw.button2, raw.button3].filter(Boolean);

  if (nested.length > 0) {
    const fallback = nested.map(imagesOf).find((i) => i.length) ?? imagesOf(raw);
    return {
      name: raw.name,
      optionKind: nested.every((n) => /^\d+\s*(mm|мм)$/i.test(n.name))
        ? "height"
        : "type",
      options: nested.map((n) => {
        const own = imagesOf(n);
        return {
          name: n.name,
          price: n.reducere ?? n.pret1 ?? null,
          oldPrice: n.reducere ? n.pret1 : null,
          description: n.descriere ?? raw.descriere ?? "",
          images: own.length ? own : fallback,
          samplePhoto: own.length === 0,
        };
      }),
    };
  }

  const materials = [1, 2, 3].filter((i) => raw[`opt${i}`]);
  const base = { description: raw.descriere ?? "", images: imagesOf(raw) };

  return {
    name: raw.name,
    optionKind: materials.length ? "material" : null,
    options: materials.length
      ? materials.map((i) => ({
          ...base,
          name: raw[`opt${i}`],
          price: raw[`pret${i}`] ?? null,
          oldPrice: null,
          samplePhoto: true,
        }))
      : [
          {
            ...base,
            name: "",
            price: raw.reducere ?? raw.pret1 ?? null,
            oldPrice: raw.reducere ? raw.pret1 : null,
            samplePhoto: false,
          },
        ],
  };
}

function toProduct(raw: Raw, language: string): CatalogProduct {
  const text: Raw = language === "ru" ? raw.translations.ru : raw.translations.ro;
  const parts = [text.btn1, text.btn2, text.btn3, text.btn4]
    .filter(Boolean)
    .map(toPart);
  const prices = parts
    .flatMap((part) => part.options.map((option) => option.price))
    .filter((price): price is string => price !== null)
    .sort((a, b) => parseFloat(a) - parseFloat(b));

  return {
    id: raw.id,
    categoryId: raw.categoryId,
    name: text.name,
    description: text.descriere ?? "",
    image: raw.image,
    price: text.pret1 ?? null,
    fromPrice: prices[0] ?? null,
    hasComponents: raw.categoryId === HIVES_CATEGORY && parts.length > 0,
    parts,
  };
}

export function getProducts(language: string): CatalogProduct[] {
  return (productsData as Raw[]).map((raw) => toProduct(raw, language));
}

export function getProduct(id: number, language: string) {
  return getProducts(language).find((product) => product.id === id);
}
