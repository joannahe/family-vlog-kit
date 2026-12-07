import {Audio} from "@remotion/media";
import {interpolate, staticFile, useCurrentFrame, useVideoConfig} from "remotion";

export const Music = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  return (
    <Audio
      name="示例音乐：Bright Day Vlog"
      src={staticFile("audio/bright-day-vlog-70s.m4a")}
      volume={interpolate(
        frame,
        [0, fps, durationInFrames - 2 * fps, durationInFrames - 1],
        [0, 0.5, 0.5, 0],
        {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
      )}
    />
  );
};