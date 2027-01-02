export type StartedMenuButton = {
  value: "next" | "start" | "newGame" | "close";
  icon: string;
  title: string;
};

export type StartedMenuButtonsStartGame = (hasSave: boolean) => StartedMenuButton[];
