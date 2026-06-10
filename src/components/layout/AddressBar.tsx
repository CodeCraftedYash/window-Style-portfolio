import { CONFIG } from "../../data/config";
import { usePortfolioStore } from "../../store/portfolioStore";
import type { Translation } from "../../types/translation";

interface Props {
  t: Translation;
}

export default function AddressBar({
  t,
}: Props) {
  const isNight =
    usePortfolioStore(
      (state) => state.isNight
    );

  const toggleTheme =
    usePortfolioStore(
      (state) => state.toggleTheme
    );

  return (
    <div className="addressbar">
      <div className="nav-arrows">
        <div className="nav-btn">
          ◀
        </div>

        <div className="nav-btn">
          ▶
        </div>
      </div>

      <div className="address-box">
        <span>
          {t.addressBar}
        </span>

        <span>▾</span>
      </div>

      <a
        href={CONFIG.youtubeUrl}
        target="_blank"
        rel="noreferrer"
        className="visit-btn"
      >
        ▶ {t.ytButton}
      </a>

      <div className="dn-wrap">
        <span>
          {isNight
            ? "🌙"
            : "☀️"}
        </span>

        <button
          className="dn-toggle"
          onClick={toggleTheme}
        >
          <div
            className={`dn-knob ${
              isNight
                ? "active"
                : ""
            }`}
          />
        </button>
      </div>
    </div>
  );
}