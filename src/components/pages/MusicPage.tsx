import type { Translation } from "../../types/translation";
import bg from "../../assets/musicBg.jpeg";
import { musics } from "../../data/musics";
import SongCard from "../layout/SongCard";
import { useMusicStore } from "../../store/playerStore";
import MusicController from "../layout/MusicController";
type props = {
  t: Translation;
  language: "en" | "ru";
};
const MusicPage = ({ t, language = "en" }: props) => {
  const name = t.sideName;
const currentIndex = useMusicStore(
  (state) => state.currentIndex
);
const currentSong = musics[currentIndex];
const isPlaying = useMusicStore(s=>s.isPlaying);
 const duration = currentSong?.duration ?? "0:00";
  return (
    <div className="relative">
      <div className="relative h-122 md:h-145">
        <img
          className=" absolute rounded-xl overflow-hidden h-full w-full -z-10"
          src={bg}
          alt="bg image"
        />
        <div className="flex flex-col h-full justify-between">
          <div className="flex flex-nowrap gap-4 py-2 h-24">
            <div className={`text-[44px] w-fit leading-18 ${isPlaying?"spin":""}`}>💿</div>
            <div className="grow text-white">
              <h2 className="text-[8px]">{t.album}</h2>
              <h2 className="text-[15px]">{language === "en" ?currentSong?.titleEn:currentSong?.titleRu}</h2>
              <h3 className="text-[10px] text-emerald-200">{duration}</h3>
            </div>
          </div>
          <div className="flex flex-col gap-2 overflow-y-scroll h-50 md:h-70 border-y border-white">
            {musics.map((item, index) => (
              <SongCard
                title={language === "en" ? item.titleEn : item.titleRu}
                key={index}
                index={index}
                currentIndex={currentIndex}
              />
            ))}
          </div>
          <div className="h-1 w-full"></div>
          <MusicController name={name}/>
        </div>
      </div>
    </div>
  );
};

export default MusicPage;
