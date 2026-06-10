// store/musicStore.ts

import { create } from "zustand";
import { Howl } from "howler";
import { musics } from "../data/musics";

interface MusicState {
  sound: Howl | null;
  currentIndex: number;
  isPlaying: boolean;

  playSong: (index: number) => void;
  pauseSong: () => void;
  nextSong: () => void;
  previousSong: () => void;
}

export const useMusicStore = create<MusicState>(
  (set, get) => ({
    sound: null,
    currentIndex: 0,
    isPlaying: false,

    playSong: (index) => {
      console.log("received", index);
      const current = get().sound;

      current?.stop();

      const song = musics[index];
 console.log("song", song);

      const sound = new Howl({
        src: [song.src],
        html5: true,

        onend: () => {
          get().nextSong();
        },
      });

      sound.play();

      set({
        sound,
        currentIndex: index,
        isPlaying: true,
      });
    },

    pauseSong: () => {
      const sound = get().sound;

      if (!sound) return;

      sound.pause();

      set({
        isPlaying: false,
      });
    },

    nextSong: () => {
      const next =
        (get().currentIndex + 1) %
        musics.length;

      get().playSong(next);
    },

    previousSong: () => {
      const current =
        get().currentIndex;

      const prev =
        current === 0
          ? musics.length - 1
          : current - 1;

      get().playSong(prev);
    },
  })
);