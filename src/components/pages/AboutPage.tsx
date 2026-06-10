import type { Translation } from "../../types/translation";

interface Props {
  t: Translation;
}

export default function AboutPage({ t }: Props) {
  return (
    <div >
      <h1 className="page-title">{t.aboutTitle}</h1>

      <div className="bio-row">
        <div>{t.aboutIntro}</div>
      </div>

      <div className="info-cards">
        <div className="info-card">
          <div className="card-label">{t.card3Label}</div>

          {t.card3Body}
        </div>

        <div className="info-card">
          <div className="card-label">{t.card4Label}</div>

          {t.card4Body}
        </div>
      </div>
    </div>
  );
}
