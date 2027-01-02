import { useEffect, useRef } from "react";
import { ambientBg, ambientFadeDuration, ambientVolume } from "./StartedMenu.data";

export const useStartedMenuAmbient = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const context = new AudioContext();
    const gain = context.createGain();
    const controller = new AbortController();
    let buffer: AudioBuffer | undefined;
    let source: AudioBufferSourceNode | undefined;

    gain.gain.value = 0;
    gain.connect(context.destination);

    const removeListeners = () => {
      window.removeEventListener("click", resume, true);
      window.removeEventListener("keydown", resume, true);
    };

    const start = () => {
      if (
        controller.signal.aborted ||
        source ||
        !buffer ||
        context.state !== "running"
      ) {
        return;
      }

      source = context.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(gain);

      const now = context.currentTime;
      const offset = (videoRef.current?.currentTime ?? 0) % buffer.duration;

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(
        Math.min(100, Math.max(0, ambientVolume)) / 100,
        now + ambientFadeDuration,
      );
      source.start(now, offset);
      removeListeners();
    };

    function resume() {
      if (!controller.signal.aborted) {
        void context
          .resume()
          .then(start)
          .catch(() => undefined);
      }
    }

    window.addEventListener("click", resume, true);
    window.addEventListener("keydown", resume, true);

    void fetch(ambientBg, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok || controller.signal.aborted) {
          removeListeners();
          return;
        }

        buffer = await context.decodeAudioData(await response.arrayBuffer());
        start();
      })
      .catch(removeListeners);

    resume();

    return () => {
      controller.abort();
      removeListeners();
      source?.stop();
      source?.disconnect();
      gain.disconnect();
      void context.close();
    };
  }, [videoRef]);

  return videoRef;
};
