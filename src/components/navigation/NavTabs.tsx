import { usePortfolioStore } from "../../store/portfolioStore";
import type { Page } from "../../types/page";

interface Props {
  labels: string[];
}

const pages: Page[] = [
  "home",
  "hobbies",
  "gallery",
  "about",
];

export default function NavTabs({
  labels,
}: Props) {
  const currentPage =
    usePortfolioStore(
      (state) => state.currentPage
    );

  const setCurrentPage =
    usePortfolioStore(
      (state) => state.setCurrentPage
    );

  return (
    <div className="nav-tabs">
      {labels.map(
        (label, index) => {
          const page =
            pages[index];

          return (
            <button
              key={page}
              className={`nav-tab ${
                currentPage === page
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setCurrentPage(page)
              }
            >
              {label}
            </button>
          );
        }
      )}
    </div>
  );
}