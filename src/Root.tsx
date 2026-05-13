import "./index.css";
import { Composition } from "remotion";
import { JCKVideo } from "./JCKVideo";

const FPS = 30;
const DURATION_SECONDS = 30;

export const RemotionRoot = () => {
  return (
    <Composition
      id="JCKLasVegas2026"
      component={JCKVideo}
      durationInFrames={DURATION_SECONDS * FPS}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
