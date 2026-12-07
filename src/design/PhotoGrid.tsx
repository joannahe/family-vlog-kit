import {
  AbsoluteFill,
  CanvasImage,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {COLORS, EMOJI, FONT} from "./theme";

export const PhotoGrid = ({
  sources,
  label,
  heading,
  subtitle,
  emoji,
  frames,
  tilt = -1.5,
}: {
  readonly sources: readonly string[];
  readonly label: string;
  readonly heading: string;
  readonly subtitle: string;
  readonly emoji: string;
  readonly frames: number;
  readonly tilt?: number;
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
        name="照片页标签"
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
        name="照片页标题"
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
        {heading}
      </Interactive.Div>

      <Interactive.Div
        name="四宫格相纸"
        style={{
          position: "absolute",
          left: 112,
          top: 330,
          width: 856,
          height: 1200,
          backgroundColor: COLORS.paper,
          padding: 22,
          borderRadius: 5,
          rotate: `${tilt}deg`,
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
            left: 290,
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
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            width: 812,
            height: 1080,
            backgroundColor: "#eee9de",
            overflow: "hidden",
          }}
        >
          {sources.map((src, i) => (
            <div
              key={src}
              style={{
                width: 398,
                height: 531,
                overflow: "hidden",
                backgroundColor: "#e9e0cc",
                rotate: i % 2 ? "0.8deg" : "-0.8deg",
              }}
            >
              <CanvasImage
                name={`网格照片 ${i + 1}`}
                src={src}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  scale: interpolate(frame, [0, frames], [1, 1.03], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    output: "perceptual-scale",
                  }),
                }}
              />
            </div>
          ))}
        </div>
      </Interactive.Div>

      <div
        style={{
          position: "absolute",
          right: 36,
          top: 268,
          width: 196,
          height: 196,
          fontFamily: EMOJI,
          fontSize: 196,
          lineHeight: 1,
          textAlign: "center",
          rotate: "9deg",
          filter: "drop-shadow(0 8px 0 rgba(122,78,26,0.15))",
          scale: interpolate(frame, [6, 16], [0.6, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.back(1.6)),
          }),
        }}
      >
        {emoji}
      </div>

      <Interactive.Div
        name="照片说明"
        style={{
          position: "absolute",
          left: 96,
          right: 150,
          top: 1446,
          textAlign: "center",
          color: "#6b6355",
          fontSize: 50,
          fontWeight: 600,
          lineHeight: 1.4,
          opacity: interpolate(frame, [10, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [10, 22], ["0px 16px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {subtitle}
      </Interactive.Div>
    </AbsoluteFill>
  );
};
