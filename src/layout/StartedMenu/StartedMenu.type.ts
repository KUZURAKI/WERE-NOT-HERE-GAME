import type { RefObject } from "react";

export type StartedMenuButton = {
  value: "next" | "start" | "newGame" | "close";
  icon: string;
  title: string;
};

export type StartedMenuButtonsStartGame = (
  hasSave: boolean,
) => StartedMenuButton[];

export type StartedMenuAmbientState = {
  videoRef: RefObject<HTMLVideoElement | null>;
  fadeOut: (duration: number) => void;
};
