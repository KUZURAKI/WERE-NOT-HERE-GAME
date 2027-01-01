export type MenuButton = {
  value: "next" | "start" | "newGame" | "close";
  icon: string;
  title: string;
};

export type MenuButtonsStartGame = (hasSave: boolean) => MenuButton[];
