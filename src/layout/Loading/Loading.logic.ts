import { useEffect, useState } from "react";
import { loadingDuration, loadingPercent } from "./Loading.data";

export const useLoadingProgress = () => {
  const [percent, setPercent] = useState(loadingPercent);

  useEffect(() => {
    const startedAt = performance.now();
    const duration = loadingDuration * 1000;

    const timer = window.setInterval(() => {
      const current = Math.min(100, Math.floor((performance.now() - startedAt) / duration * 100));

      setPercent(current);

      if (current === 100) window.clearInterval(timer);
    }, duration / 100);

    return () => window.clearInterval(timer);
  }, []);

  return percent;
};
