import { gallery } from "../../data/gallery";

interface Props {
  language: "en" | "ru";
  title: string;
}

export default function GalleryPage({ language, title }: Props) {
  return (
    <div className="">
      <h1 className="page-title">{title}</h1>

      <div className="gallery-grid">
        {gallery.map((item) => (
          <div
            key={item.en}
            className="gallery-item border-2 border-white"
            style={{
              background: item.bg,
            }}
          >
            {item.emoji}

            <div className="gallery-cap">
              {language === "en" ? item.en : item.ru}
            </div>
          </div>
        ))}
      </div>
      <div className="md:hidden"></div>
    </div>
  );
}
