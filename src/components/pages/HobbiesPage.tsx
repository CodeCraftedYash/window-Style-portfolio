import { hobbies } from "../../data/hobbies";

interface Props {
  language: "en" | "ru";
  title: string;
}

export default function HobbiesPage({ language, title }: Props) {
  return (
    <>
      <h1 className="page-title">{title}</h1>

      <div className="hobbies-grid">
        {hobbies.map((hobby) => (
          <div key={hobby.en} className="hobby-card">
            <div className="hobby-icon">{hobby.icon}</div>

            <div>
              <h3>{language === "en" ? hobby.en : hobby.ru}</h3>

              <p>{language === "en" ? hobby.descEn : hobby.descRu}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
