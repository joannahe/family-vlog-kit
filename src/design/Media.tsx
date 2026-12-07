import {CanvasImage, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {Video} from "@remotion/media";
import type {CSSProperties} from "react";

const VIDEO = /\.(mp4|mov|m4v|webm|mkv)$/i;

export type MediaProps = {
  readonly src: string;
  readonly frames: number;
  readonly name?: string;
  readonly focus?: string;
  readonly zoom?: number;
  readonly pan?: {readonly from: number; readonly to: number; readonly y?: string};
  readonly startAt?: number;
  readonly playbackRate?: number;
  readonly volume?: number;
  readonly style?: CSSProperties;
};

/**
 * 一张图或一段视频，统一做缓慢推近。剪辑时只换 src，
 * 图片走 CanvasImage，视频走 @remotion/media 的 Video。
 */
export const Media = ({
  src,
  frames,
  name,
  focus = "50% 50%",
  zoom = 1.045,
  pan,
  startAt = 0,
  playbackRate = 1,
  volume = 1,
  style,
}: MediaProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const position = pan
    ? `${interpolate(frame, [0, Math.max(frames - 1, 1)], [pan.from, pan.to], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })}% ${pan.y ?? "50%"}`
    : focus;
  const scale = interpolate(frame, [0, Math.max(frames - 1, 1)], [1, zoom], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.linear,
    output: "perceptual-scale",
  });
  const shared: CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: position,
    scale,
    ...style,
  };

  if (VIDEO.test(src)) {
    return (
      <Video
        name={name}
        src={src}
        objectFit="cover"
        trimBefore={Math.round(startAt * fps)}
        playbackRate={playbackRate}
        volume={interpolate(frame, [0, 4, frames - 8, frames - 1], [0, volume, volume, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
        style={shared}
      />
    );
  }

  return <CanvasImage name={name} src={src} style={shared} />;
};
