import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {Media} from "./Media";
import {COLORS, EMOJI, FONT, LATIN} from "./theme";

export const PaperCard = ({
  src,
  frames,
  caption,
  label = "AUTUMN LEAVES",
  emoji = "🍂",
  tilt = -2,
  footer = "FAMILY VLOG · AUTUMN",
  focus,
  zoom,
}: {
  readonly src: string;
  readonly frames: number;
  readonly caption: string;
  readonly label?: string;
  readonly emoji?: string;
  readonly tilt?: number;
  readonly footer?: string;
  readonly focus?: string;
  readonly zoom?: number;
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
        name="相纸页标签"
        style={{
          position: "absolute",
          left: 90,
          top: 118,
          color: COLORS.amber,
          fontFamily: LATIN,
          fontSize: 30,
          letterSpacing: 6,
        }}
      >
        {label}
      </Interactive.Div>

      <Interactive.Div
        name="相纸"
        style={{
          position: "absolute",
          left: 110,
          top: 292,
          width: 860,
          height: 1190,
          backgroundColor: COLORS.paper,
          padding: 24,
          rotate: `${tilt}deg`,
          boxShadow: "0 24px 55px rgba(120,80,30,0.18)",
          scale: interpolate(frame, [0, 20], [0.94, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }),
          opacity: interpolate(frame, [0, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 300,
            top: -26,
            width: 260,
            height: 58,
            backgroundColor: "rgba(255,212,92,0.55)",
            rotate: "-3deg",
            borderLeft: "2px dashed rgba(160,122,74,0.25)",
            borderRight: "2px dashed rgba(160,122,74,0.25)",
          }}
        />
        <div
          style={{
            position: "relative",
            width: 812,
            height: 1082,
            overflow: "hidden",
            borderRadius: 4,
            backgroundColor: "#e9e0cc",
          }}
        >
          <Media
            src={src}
            frames={frames}
            name="相纸里的素材"
            focus={focus}
            zoom={zoom ?? 1.03}
            style={{position: "absolute", inset: 0}}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg,rgba(40,30,10,0.04) 0%,transparent 30%,transparent 70%,rgba(40,30,10,0.22) 100%)",
            }}
          />
        </div>
        <Interactive.Div
          name="相纸说明"
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            bottom: 34,
            padding: "12px 20px",
            textAlign: "center",
            color: "#5d4a35",
            backgroundColor: "rgba(255,253,248,0.88)",
            borderRadius: 14,
            fontSize: 40,
            fontWeight: 600,
            lineHeight: 1.35,
          }}
        >
          {caption}
        </Interactive.Div>
      </Interactive.Div>

      <div
        style={{
          position: "absolute",
          right: 44,
          top: 250,
          width: 196,
          height: 196,
          fontFamily: EMOJI,
          fontSize: 196,
          lineHeight: 1,
          textAlign: "center",
          rotate: "10deg",
          filter: "drop-shadow(0 8px 0 rgba(122,78,26,0.15))",
          scale: interpolate(frame, [4, 14], [0.6, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.back(1.6)),
          }),
        }}
      >
        {emoji}
      </div>

      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 72,
          color: COLORS.amber,
          fontFamily: LATIN,
          fontSize: 26,
          letterSpacing: 5,
          opacity: interpolate(frame, [8, 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {footer}
      </div>
    </AbsoluteFill>
  );
};
