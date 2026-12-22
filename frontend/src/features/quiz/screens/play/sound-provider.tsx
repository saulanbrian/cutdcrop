/* eslint-disable react-hooks/immutability -- Expo Audio player.loop is an external imperative native player property. */
import { useAudioPlayer } from "expo-audio";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from "react";

const countDownTickSource = require("@/assets/sounds/countdown-tick.mp3");
const quizBackgroundMusicSource = require("@/assets/sounds/quiz-background-music.mp3");
const quizAnswerClickSoundSource = require("@/assets/sounds/quiz-answer-click-sound.mp3");

type SoundName =
  | "countdownTick"
  | "quizBackgroundMusic"
  | "quizAnswerClickSound";

type Sound = {
  play: () => void;
  stop: () => void;
};

type QuizSoundContextValue = {
  countdownTick: Sound;
  quizBackgroundMusic: Sound;
  quizAnswerClickSound: Sound;
};

const QuizSoundContext = createContext<QuizSoundContextValue | null>(null);

export function useQuizSound() {
  const context = useContext(QuizSoundContext);
  if (!context) {
    throw new Error("useQuizSound must be used inside QuizSoundProvider");
  }
  return context;
}

export default function QuizSoundProvider({ children }: PropsWithChildren) {
  const countDownTick = useAudioPlayer(countDownTickSource);
  const quizBackgroundMusic = useAudioPlayer(quizBackgroundMusicSource);
  const quizAnswerClickSound = useAudioPlayer(quizAnswerClickSoundSource);

  useEffect(() => {
    quizBackgroundMusic.loop = true;
  }, [quizBackgroundMusic]);

  const sounds = useMemo(
    () => ({
      countdownTick: countDownTick,
      quizBackgroundMusic,
      quizAnswerClickSound,
    }),
    [countDownTick, quizBackgroundMusic, quizAnswerClickSound],
  );

  const play = useCallback(
    (soundName: SoundName) => {
      const sound = sounds[soundName];
      sound.seekTo(0);
      sound.play();
    },
    [sounds],
  );

  const stop = useCallback(
    (soundName: SoundName) => {
      const sound = sounds[soundName];
      sound.pause();
      sound.seekTo(0);
    },
    [sounds],
  );

  const value = useMemo<QuizSoundContextValue>(
    () => ({
      countdownTick: {
        play: () => play("countdownTick"),
        stop: () => stop("countdownTick"),
      },
      quizBackgroundMusic: {
        play: () => play("quizBackgroundMusic"),
        stop: () => stop("quizBackgroundMusic"),
      },
      quizAnswerClickSound: {
        play: () => play("quizAnswerClickSound"),
        stop: () => stop("quizAnswerClickSound"),
      },
    }),
    [play, stop],
  );

  return (
    <QuizSoundContext.Provider value={value}>
      {children}
    </QuizSoundContext.Provider>
  );
}
