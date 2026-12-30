import Translation from "../translate.json";
import categoriesData from "../categories.json";
import useLanguage from "../../public/LanguageContext";

export function getTranslatedContent(language: string) {
  return language === "ru" ? Translation.data.ru : Translation.data.ro;
}

export function getTranslatedCategories(language: string) {
  return categoriesData.map((category) => ({
    ...category,
    translations:
      language === "ru" ? category.translations.ru : category.translations.ro,
  }));
}

const LANGUAGES = [
  { code: "ro", label: "RO", name: "Română" },
  { code: "ru", label: "RU", name: "Русский" },
];

function TranslationRoToRu() {
  const { language, setLanguage } = useLanguage();
  const content = getTranslatedContent(language);

  return (
    <div
      role="group"
      aria-label={content.Language}
      className="inline-flex rounded-lg border border-dark_purple bg-white p-0.5 text-base"
    >
      {LANGUAGES.map(({ code, label, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={`${label}, ${name}`}
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
          className={`min-h-[44px] min-w-[44px] rounded-md px-2 font-bold transition-colors ${
            language === code
              ? "bg-dark_purple text-white"
              : "text-dark_purple hover:bg-honey-light"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default TranslationRoToRu;
