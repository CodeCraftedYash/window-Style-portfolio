import { translations } from "../data/translations";
import type { Translation } from "../types/translation";
import { usePortfolioStore } from "../store/portfolioStore";

export function useTranslation(): Translation {
  const language =
    usePortfolioStore(
      (state) => state.language
    );

  return translations[language];
}