import "./styles/globals.css";
import { usePortfolioStore } from "./store/portfolioStore";
import NavTabs from "./components/layout/NavTabs";
import HomePage from "./components/pages/HomePage";
import HobbiesPage from "./components/pages/HobbiesPage";
import GalleryPage from "./components/pages/GalleryPage";
import AboutPage from "./components/pages/AboutPage";
import Sidebar from "./components/layout/Sidebar";
import TitleBar from "./components/layout/TitleBar";
import AddressBar from "./components/layout/AddressBar";
import Footer from "./components/layout/Footer";
import Stars from "./components/background/Stars";
import Clouds from "./components/background/Clouds";
import Ground from "./components/background/Ground";
import { useTranslation } from "./hooks/useTranslation";
import MusicPage from "./components/pages/MusicPage";
import NotesPage from "./components/pages/NotesPage";

function App() {
  const language: "en" | "ru" = usePortfolioStore((state) => state.language);
  const setLanguage = usePortfolioStore((state) => state.setLanguage);
  const activeTab = usePortfolioStore((state) => state.activeTab);
  const isNight = usePortfolioStore((state) => state.isNight);
  const t = useTranslation();
  return (
    <div className="">
      <div className={isNight ? "night" : ""}>
        <div className="sky-bg" />

        <Stars />
        <Clouds />
        <Ground />
        <div className="window brd">
          <TitleBar title={t.windowTitle} />

          <AddressBar t={t} />

          <div className="bkbar">
            <span>☀️</span>
            <span>⭐</span>
            <span>🌐 Recently visited +</span>
            <span>🔖 Bookmarks +</span>
            <span>💾 Quick Saves +</span>
          </div>

          <NavTabs tabs={t.tabs} />

          <div className="relative flex flex-col sm:flex-row gap-5 brd">
            <div className="hidden md:block"><Sidebar language={language} t={t}/></div>
            
            <div className="main-panel grow">
              {activeTab === "home" && <HomePage t={t} language={language}/>}

              {activeTab === "hobbies" && <HobbiesPage language={language} title={t.hobbiesTitle} />}

              {activeTab === "gallery" && <GalleryPage  language={language} title={t.galleryTitle}/>}

              {activeTab === "about" && <AboutPage t={t}/>}

              {activeTab === "music" && <MusicPage language={language} t={t}/>}

              {activeTab === "notes" && <NotesPage t={t}/>}
            </div>
          </div>
            <div className="w-full bg-footer border-t border-white/40  h-24 ">
          <div className="flex flex-nowrap items-center justify-between w-[98%] mx-auto py-2">
            <span>🌐</span>
          <div className="w-[80%] mx-auto flex gap-4 pt-2">
            <button
              className={`${language === "en" ? "active-lang" : ""} eng-btn grow rounded-lg py-0.5 text-white hover:cursor-pointer text-[12px]`}
              onClick={() => setLanguage("en")}
            >
              English
            </button>

            <button
              className={`${language === "ru" ? "active-lang" : ""} ru-btn grow rounded-lg py-0.5 text-white hover:cursor-pointer text-[12px]`}
              onClick={() => setLanguage("ru")}
            >
              Русский
            </button>
          </div>
            <div className="s-icons">
              <span>⌃</span>
              <span>☁️</span>
              <span>📶</span>
              <span>⧉</span>
            </div>
          </div>

          <Footer text={t.footer} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
