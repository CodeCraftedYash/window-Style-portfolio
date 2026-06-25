import { usePortfolioStore } from "../../store/portfolioStore";

interface Props {
  tabs: string[];
}

export default function NavTabs({
  tabs,
}: Props) {
  const activeTab =
    usePortfolioStore(
      (state) => state.activeTab
    );

  const setActiveTab =
    usePortfolioStore(
      (state) => state.setActiveTab
    );

  const tabIds = [
    "home",
    "hobbies",
    "gallery",
    "about",
    "music",
    "notes"
  ] as const;

  return (
    <div className="nav-tabs no-scrollbar">
      {tabs.map((tab, index) => (
        <div
          key={tab}
          className={`nav-tab ${
            activeTab ===
            tabIds[index]
              ? "active"
              : ""
          } brd`}
          onClick={() =>
            setActiveTab(
              tabIds[index]
            )
          }
        >
          {tab}
        </div>
      ))}
    </div>
  );
}