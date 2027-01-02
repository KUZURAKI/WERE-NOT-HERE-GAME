import { useEffect, useRef } from "react";
import type { StartedMenuAmbientState } from "./StartedMenu.type";
import {
  ambientBg,
  ambientFadeDuration,
  ambientHoldDuration,
  ambientVolume,
} from "./StartedMenu.data";

export const useStartedMenuAmbient = (): StartedMenuAmbientState => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadeOutRef = useRef<((duration: number) => void) | null>(null);

  useEffect(() => {
    const context = new AudioContext();
    const gain = context.createGain();
    const controller = new AbortController();
    let buffer: AudioBuffer | undefined;
    let source: AudioBufferSourceNode | undefined;
    let leaving = false;
    let fadeInStartedAt = 0;
    const volume = Math.min(100, Math.max(0, ambientVolume)) / 100;

    gain.gain.value = 0;
    gain.connect(context.destination);

    const removeListeners = () => {
      window.removeEventListener("click", resume, true);
      window.removeEventListener("keydown", resume, true);
    };

    const start = () => {
      if (
        controller.signal.aborted ||
        leaving ||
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

      fadeInStartedAt = now;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(volume, now + ambientFadeDuration);
      source.start(now, offset);
      removeListeners();
    };

    function resume() {
      if (!controller.signal.aborted && !leaving) {
        void context
          .resume()
          .then(start)
          .catch(() => undefined);
      }
    }

    fadeOutRef.current = (duration) => {
      leaving = true;
      removeListeners();

      const now = context.currentTime;
      const total = duration / 1000;
      const holdDuration = Math.min(ambientHoldDuration, total / 2);
      const fadeInProgress =
        ambientFadeDuration > 0
          ? Math.min(
              1,
              Math.max(0, (now - fadeInStartedAt) / ambientFadeDuration),
            )
          : 1;
      const currentVolume = source ? volume * fadeInProgress : 0;

      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(currentVolume, now);
      gain.gain.setValueAtTime(currentVolume, now + holdDuration);
      gain.gain.linearRampToValueAtTime(0, now + total);
    };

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
      fadeOutRef.current = null;
      controller.abort();
      removeListeners();
      source?.stop();
      source?.disconnect();
      gain.disconnect();
      void context.close();
    };
  }, [videoRef]);

  return { videoRef, fadeOut: (duration) => fadeOutRef.current?.(duration) };
};
