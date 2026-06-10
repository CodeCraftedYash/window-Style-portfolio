import { useMusicStore } from "../../store/playerStore";

interface Props {
  id: number;
  title: string | undefined;
  src: string;
}

export default function SongCard({ id, title="music", src }: Props) {
  const playSong = useMusicStore((state) => state.playSong);
  const currentSong = useMusicStore((state) => state.currentSong);
  return (
    <div
      className="py-1 px-1 flex flex-nowrap gap-4 border-y text-white border-white/50 hover:bg-[#05f28b60] transition-all duration-100 ease-in-out hover:cursor-pointer"
      style={{
        backgroundColor: currentSong?.id === id ? "#05124f60" : "",
      }}
      onClick={()=>playSong({id,title,src})}
    >
      <span
        className=""
        style={{ opacity: currentSong?.id === id ? "100%" : "0%" }}
      >
        ⏸️
      </span>
      {title}
    </div>
  );
}
