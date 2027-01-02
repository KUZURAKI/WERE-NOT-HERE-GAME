import type { StartedMenuButtonsStartGame } from "./StartedMenu.type";

export const startedMenuTitle = "НАС - ЗДЕСЬ\nНЕТ";

export const startedMenuButtonsStartGame: StartedMenuButtonsStartGame = (
  hasSave,
) => [
  {
    value: hasSave ? "next" : "start",
    icon: "",
    title: hasSave ? "Продолжить" : "Начать",
  },
  {
    value: "newGame",
    icon: "",
    title: "Начать игру сначала",
  },
  {
    value: "close",
    icon: "",
    title: "Закрыть игру",
  },
];

export const imgBg = "/started-menu/background.png";
export const videoBg = "/started-menu/background.mp4";

export const ambientBg = "/started-menu/ambient.wav";
export const ambientVolume = 10;
export const ambientFadeDuration = 3;
export const ambientHoldDuration = 3;
