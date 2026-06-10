import { CONFIG } from "../../data/config";
import type { Translation } from "../../types/translation";
import Sidebar from "../layout/Sidebar";

interface Props {
  t: Translation;
  language:"en"|"ru"
}

export default function HomePage({
  t,
  language
}: Props) {
  return (
    <>
      <h1 className="page-title">
        {t.homeTitle}
      </h1>

      <div className="hero-box">
        {CONFIG.heroEmoji}
      </div>

      <div className="bio-row">
        <div>{t.bioPara}</div>
      </div>

      <div className="info-cards">
        <div className="info-card brd">
          <div className="card-label">
            {t.card1Label}
          </div>

          {t.card1Body}
        </div>

        <div className="info-card brd">
          <div className="card-label">
            {t.card2Label}
          </div>

          {t.card2Body}
        </div>
      </div>
      <div className="block md:hidden w-full mt-2"><Sidebar language={language} t={t}/></div>
    </>
  );
}