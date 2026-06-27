// store/musicStore.ts

import { create } from "zustand";
import { Howl } from "howler";
import { musics } from "../data/musics";

interface MusicState {
  sound: Howl | null;
  currentIndex: number;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;

  playSong: (index: number) => void;
  pauseSong: () => void;
  resumeSong: () => void;
  nextSong: () => void;
  previousSong: () => void;
  setCurrentTime: (time: number) => void;
  seekSong: (time: number) => void;
  setVolume: (volume: number) => void;
}

export const useMusicStore = create<MusicState>((set, get) => ({
  sound: null,
  currentIndex: 0,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 1,

  playSong: (index) => {
    const current = get().sound;

    current?.unload();

    const song = musics[index];

    const sound = new Howl({
      src: [song.src],
      html5: true,
      onload: () => {
        set({ duration: sound.duration() });
      },
      onend: () => {
        get().nextSong();
      },
    });
    const volume = get().volume;
    sound.volume(volume);
    sound.play();

    set({
      sound,
      currentIndex: index,
      isPlaying: true,
      currentTime: 0,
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
  resumeSong: () => {
    const sound = get().sound;
    if (!sound) return;
    sound.play();
    set({ isPlaying: true });
  },
  nextSong: () => {
    const next = (get().currentIndex + 1) % musics.length;

    get().playSong(next);
  },

  previousSong: () => {
    const current = get().currentIndex;

    const prev = current === 0 ? musics.length - 1 : current - 1;

    get().playSong(prev);
  },
  setCurrentTime: (time) => set({ currentTime: time }),

  seekSong: (time) => {
    const sound = get().sound;
    if (!sound) return;
    sound.seek(time);
    set({ currentTime: time });
  },

  setVolume: (volume) => {
    const sound = get().sound;
    if (sound) {
      sound.volume(volume);
    }
    set({ volume });
  },
}));
