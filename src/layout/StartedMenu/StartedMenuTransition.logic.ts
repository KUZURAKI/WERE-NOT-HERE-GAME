import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { startedMenuTransition } from "./StartedMenuTransition.data";
import { getStartedMenuCamera } from "./StartedMenuCamera.logic";
import type {
  StartedMenuAmbientState,
  StartedMenuButton,
} from "./StartedMenu.type";

export const useStartedMenuTransition = ({
  videoRef,
  fadeOut,
}: StartedMenuAmbientState) => {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const cameraAnimation = useRef<Animation | null>(null);
  const started = useRef(false);
  const finished = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const [isStarting, setIsStarting] = useState(false);
  const navigate = useNavigate();

  const finishTransition = () => {
    if (!started.current || finished.current) return;

    finished.current = true;
    window.clearTimeout(timer.current);

    navigate(startedMenuTransition.chapterPath);
  };

  const startTransition = (value: StartedMenuButton["value"]) => {
    if ((value !== "start" && value !== "next") || started.current) return;

    const section = sectionRef.current;
    const video = videoRef.current;
    const scene = sceneRef.current;

    if (!section || !video || !scene) return;

    const camera = getStartedMenuCamera(video);

    if (!camera) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const { finishFallbackDelay, reducedMotionDuration } =
      startedMenuTransition;
    const menuFadeDuration = reducedMotion
      ? reducedMotionDuration
      : startedMenuTransition.menuFadeDuration;
    const cameraDuration = reducedMotion
      ? reducedMotionDuration
      : startedMenuTransition.cameraDuration;

    section.style.setProperty("--menu-fade-duration", `${menuFadeDuration}ms`);
    section.style.setProperty("--camera-duration", `${cameraDuration}ms`);

    started.current = true;
    setIsStarting(true);
    fadeOut(menuFadeDuration + cameraDuration);
    void video.play().catch(() => undefined);

    if (!reducedMotion) {
      cameraAnimation.current = scene.animate(camera, {
        duration: cameraDuration,
        delay: menuFadeDuration,
        easing: "linear",
        fill: "both",
      });
    }

    timer.current = window.setTimeout(
      finishTransition,
      menuFadeDuration + cameraDuration + finishFallbackDelay,
    );
  };

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      cameraAnimation.current?.cancel();
    },
    [],
  );

  return {
    sectionRef,
    sceneRef,
    isStarting,
    startTransition,
    finishTransition,
  };
};
