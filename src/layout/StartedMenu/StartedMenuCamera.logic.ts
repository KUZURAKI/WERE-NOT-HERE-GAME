import { startedMenuTransition } from "./StartedMenuTransition.data";

export const getStartedMenuCamera = (video: HTMLVideoElement) => {
  const { width, height } = video.getBoundingClientRect();

  if (!width || !height) return null;

  const {
    frameWidth,
    frameHeight,
    cameraTarget,
    cameraOvershoot,
    cameraSamples,
    cameraEasePower,
    cameraFocusSaturation,
  } = startedMenuTransition;

  const videoWidth = video.videoWidth || frameWidth;
  const videoHeight = video.videoHeight || frameHeight;
  const cover = Math.max(width / videoWidth, height / videoHeight);
  const renderedWidth = videoWidth * cover;
  const renderedHeight = videoHeight * cover;
  const targetX = (cameraTarget.x / frameWidth - 0.5) * renderedWidth;
  const targetY = (cameraTarget.y / frameHeight - 0.5) * renderedHeight;
  const zoom =
    Math.max(
      width / ((cameraTarget.width / frameWidth) * renderedWidth),
      height / ((cameraTarget.height / frameHeight) * renderedHeight),
    ) * cameraOvershoot;

  const focusCapacity = Math.max(
    Math.abs(targetX) / Math.max(1, width / 2 - Math.abs(targetX)),
    Math.abs(targetY) / Math.max(1, height / 2 - Math.abs(targetY)),
    0.001,
  );
  const finalAvailable = (zoom - 1) / focusCapacity;
  const focusDistance = Math.min(
    cameraFocusSaturation,
    Math.max(1, finalAvailable),
  );

  return Array.from({ length: cameraSamples + 1 }, (_, step) => {
    const progress = step / cameraSamples;
    const easedProgress = Math.pow(progress, cameraEasePower);
    const movement = (1 - Math.cos(Math.PI * easedProgress)) / 2;
    const scale = 1 + (zoom - 1) * movement;
    const available = (scale - 1) / focusCapacity;
    const u = Math.min(1, available / focusDistance);
    const focus = Math.min(available, u * u * (3 - 2 * u));
    const maxX = (width * (scale - 1)) / 2;
    const maxY = (height * (scale - 1)) / 2;
    const x = Math.max(-maxX, Math.min(maxX, -targetX * (scale - 1 + focus)));
    const y = Math.max(-maxY, Math.min(maxY, -targetY * (scale - 1 + focus)));

    return {
      offset: progress,
      transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
    };
  });
};
