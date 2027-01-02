import type { MenuButtonsStartGame } from "./Menu.type";

export const menuTitile = "НАС - ЗДЕСЬ\nНЕТ";

export const menuButtonsStartGame: MenuButtonsStartGame = (hasSave) => [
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

export const imgBg = "/menu/background.png";
export const videoBg = "/menu/background.mp4";

export const ambientBg = "/menu/ambient.wav";
export const ambientVolume = 10;
export const ambientFadeDuration = 3;
