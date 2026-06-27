import { useMusicStore } from "../../store/playerStore";

interface Props {
  index: number;
  title: string;
  currentIndex: number;
}

export default function SongCard({title="music",index, currentIndex }: Props) {
  const playSong = useMusicStore((state) => state.playSong);
  const isPlaying = useMusicStore(s=>s.isPlaying);
  const pauseSong = useMusicStore(s=>s.pauseSong);
  const resumeSong = useMusicStore(s=>s.resumeSong);
  return (
    <div
      className="py-1 px-1 flex flex-nowrap gap-4 border-y text-white border-white/50 hover:bg-[#05f28b60] transition-all duration-100 ease-in-out hover:cursor-pointer"
      style={{
        backgroundColor: currentIndex === index? "#05124f60" : "",
      }}
      onClick={() =>{
         if (currentIndex === index) {
    if (isPlaying) {
      pauseSong();
    } else {
      resumeSong();
    }
  } else {
    playSong(index);
  }}
}
    >
      <span
        className=""
        style={{ opacity: currentIndex === index? "100%" : "0%" }}
      >
        ⏸️
      </span>
      {title}
    </div>
  );
}
