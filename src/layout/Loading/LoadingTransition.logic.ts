import { useState } from "react";
import type { AnimationEvent, CSSProperties } from "react";
import { loadingFadeDuration } from "./Loading.data";

const transitionStyle = { "--loading-fade-duration": `${loadingFadeDuration}s` } as CSSProperties;

export const useLoadingTransition = (percent: number) => {
  const [isFinished, setIsFinished] = useState(false);
  const isLeaving = percent === 100;

  const finishTransition = (event: AnimationEvent<HTMLElement>) => {
    if (isLeaving && event.target === event.currentTarget) setIsFinished(true);
  };

  return { isLeaving, isFinished, finishTransition, transitionStyle };
};
