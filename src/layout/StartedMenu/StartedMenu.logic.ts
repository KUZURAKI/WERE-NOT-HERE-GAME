import { useStartedMenuAmbient } from "./StartedMenuAmbient.logic";
import { useStartedMenuTransition } from "./StartedMenuTransition.logic";

export const useStartedMenu = () => {
  const ambient = useStartedMenuAmbient();
  const transition = useStartedMenuTransition(ambient);

  return { videoRef: ambient.videoRef, ...transition };
};
