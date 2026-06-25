import { create } from "zustand";

type Language = "en" | "ru";

type Tab =
  | "home"
  | "hobbies"
  | "gallery"
  | "about"
  | "music"
  | "notes"

  type Page =
  | "home"
  | "hobbies"
  | "gallery"
  | "about"
  | "music"
  | "notes"
  
interface PortfolioStore {
  language: Language;
  activeTab: Tab;
  isNight: boolean;
  currentPage: Page;
  setCurrentPage: (
    page: Page
  ) => void;
  setLanguage: (
    language: Language
  ) => void;

  setActiveTab: (
    tab: Tab
  ) => void;

  toggleTheme: () => void;
}


export const usePortfolioStore =
  create<PortfolioStore>((set) => ({
    language: "en",

    activeTab: "home",

    isNight: false,

    currentPage: "home",

    setCurrentPage: (page) => set({ currentPage: page }),

    setLanguage: (language) =>
      set({ language }),

    setActiveTab: (activeTab) =>
      set({ activeTab }),

    toggleTheme: () =>
      set((state) => ({
        isNight: !state.isNight,
      })),
  }));