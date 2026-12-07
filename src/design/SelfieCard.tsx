import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {DialogueCard} from "./DialogueCard";
import {Media} from "./Media";
import {COLORS, FONT} from "./theme";
import type {Line} from "./types";

export const SelfieCard = ({
  src,
  frames,
  label,
  title,
  lines,
}: {
  readonly src: string;
  readonly frames: number;
  readonly label: string;
  readonly title: string;
  readonly lines: readonly Line[];
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.cream, fontFamily: FONT}}>
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          right: -470,
          top: -430,
          borderRadius: "50%",
          backgroundColor: "#f3dfba",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -280,
          bottom: -380,
          width: 620,
          height: 620,
          borderRadius: "50%",
          backgroundColor: COLORS.sage,
        }}
      />
      <Interactive.Div
        name="竖拍页标签"
        style={{
          position: "absolute",
          left: 92,
          top: 112,
          color: COLORS.amber,
          fontFamily: "Arial, sans-serif",
          fontSize: 30,
          letterSpacing: 6,
        }}
      >
        {label}
      </Interactive.Div>
      <Interactive.Div
        name="竖拍页标题"
        style={{
          position: "absolute",
          left: 88,
          top: 172,
          color: COLORS.body,
          fontSize: 84,
          fontWeight: 700,
          lineHeight: 1.3,
          letterSpacing: 2,
          opacity: interpolate(frame, [4, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [4, 16], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }),
        }}
      >
        {title}
      </Interactive.Div>

      <Interactive.Div
        name="竖拍相纸"
        style={{
          position: "absolute",
          left: 160,
          top: 300,
          width: 760,
          padding: 20,
          backgroundColor: COLORS.paper,
          borderRadius: 5,
          rotate: "-1deg",
          boxShadow: "0 24px 55px rgba(120,80,30,0.18)",
          scale: interpolate(frame, [0, 20], [0.95, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }),
          opacity: interpolate(frame, [0, 9], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 242,
            top: -26,
            width: 276,
            height: 56,
            backgroundColor: "rgba(255,212,92,0.55)",
            rotate: "-3deg",
            borderLeft: "2px dashed rgba(160,122,74,0.25)",
            borderRight: "2px dashed rgba(160,122,74,0.25)",
          }}
        />
        <div
          style={{
            position: "relative",
            width: 720,
            height: 900,
            overflow: "hidden",
            borderRadius: 4,
            backgroundColor: "#e9e0cc",
          }}
        >
          <Media
            src={src}
            frames={frames}
            name="竖拍素材"
            focus="50% 40%"
            zoom={1.03}
            style={{position: "absolute", inset: 0}}
          />
        </div>
      </Interactive.Div>

      <DialogueCard lines={lines} typeScale={1.16} />
    </AbsoluteFill>
  );
};
