import { hobbies } from "../../data/hobbies";
import { socials } from "../../data/socials";
import type { Translation } from "../../types/translation";
import avatar from '../../assets/avatar.jpg';

interface Props {
  language: "en" | "ru";
  t: Translation;
}

export default function Sidebar({
  language,t
}: Props) {
  const firstItem = t.sideInfo[0].split(":");
  return (
    <div className="flex flex-col items-center w-full sm:w-50 py-4">
      <div className="border-2 border-white rounded-xl overflow-hidden w-28">
        <img src={avatar} alt="avatar" />
      </div>

      <div className="profile-name">
        {t.sideName}
      </div>

      <div className="profile-sub text-blue-500 font-[400]">
        {t.sideSub}
      </div>
      <div className="w-[90%] flex flex-col gap-1">
      <div className="flex flex-col gap-2 mt-3.5 whitespace-nowrap text-[12px] w-full">  
          <div>{firstItem[0]} : <span className="text-green-600">{firstItem[1]}</span></div>
          <div className="">{t.sideInfo[1]}</div>
      </div>

      <div
        style={{
          width: "100%",
          marginTop: "10px",
        }}
      >
        {hobbies.map(
          (hobby) => (
            <div
              key={hobby.en}
              className="hobby-pill brd"
            >
              {hobby.icon}
              {" "}
              {language === "en"
                ? hobby.en
                : hobby.ru}
            </div>
          )
        )}
      </div>

      <div className="social-row">
        {socials.map(
          (social) => (
            <a
              key={social.title}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="soc-btn"
            >
              {social.icon}
            </a>
          )
        )}
      </div>
      </div>
    </div>
  );
}