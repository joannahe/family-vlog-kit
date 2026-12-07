import {
  AbsoluteFill,
  CanvasImage,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {COLORS, EMOJI, FONT} from "./theme";
import type {EndingCopy} from "./types";

export const Ending = ({
  copy,
  image,
}: {
  readonly copy: EndingCopy;
  readonly image: string;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: "#f6ecdc", fontFamily: FONT}}>
      <div
        style={{
          position: "absolute",
          width: 950,
          height: 950,
          right: -540,
          top: -530,
          borderRadius: "50%",
          backgroundColor: "#f3dfba",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -300,
          bottom: -400,
          width: 650,
          height: 650,
          borderRadius: "50%",
          backgroundColor: "#efd3a6",
        }}
      />
      <Interactive.Div
        name="片尾标签"
        style={{
          position: "absolute",
          top: 116,
          left: 90,
          color: COLORS.amber,
          fontFamily: "Arial, sans-serif",
          fontSize: 30,
          letterSpacing: 5,
        }}
      >
        {copy.label}
      </Interactive.Div>
      <Interactive.Div
        name="片尾标题"
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 182,
          color: "#7a5c34",
          fontSize: 70,
          fontWeight: 700,
          lineHeight: 1.3,
          textAlign: "center",
        }}
      >
        {copy.headline}
      </Interactive.Div>
      <Interactive.Div
        name="片尾副标题"
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 292,
          color: "#7a5c34",
          fontSize: 48,
          fontWeight: 700,
          lineHeight: 1.4,
          textAlign: "center",
        }}
      >
        {copy.subhead}
      </Interactive.Div>

      <Interactive.Div
        name="片尾相纸"
        style={{
          position: "absolute",
          left: 190,
          top: 410,
          width: 700,
          height: 880,
          backgroundColor: "#fffdf5",
          boxShadow: "0 20px 50px rgba(120,80,30,0.16)",
          rotate: "2deg",
          scale: interpolate(frame, [0, 0.5 * fps], [0.88, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
            output: "perceptual-scale",
          }),
          opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 30,
            top: 30,
            width: 640,
            height: 610,
            overflow: "hidden",
            borderRadius: 4,
            backgroundColor: "#eee6d6",
          }}
        >
          <CanvasImage
            name="片尾照片"
            src={image}
            style={{width: "100%", height: "100%", objectFit: "cover"}}
          />
        </div>
        <Interactive.Div
          name="片尾卡标题"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 660,
            textAlign: "center",
            color: "#8a6a3c",
            fontSize: 62,
            fontWeight: 700,
          }}
        >
          {copy.cardTop}
        </Interactive.Div>
        <Interactive.Div
          name="片尾卡说明"
          style={{
            position: "absolute",
            left: 30,
            right: 30,
            top: 742,
            textAlign: "center",
            color: COLORS.brown,
            fontSize: 36,
            fontWeight: 600,
            lineHeight: 1.45,
          }}
        >
          {copy.cardSub}
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: 30,
            bottom: 22,
            right: 30,
            textAlign: "center",
            fontSize: 24,
            color: "#a09078",
            fontFamily: "Arial, sans-serif",
            letterSpacing: 4,
          }}
        >
          {copy.footer}
        </div>
      </Interactive.Div>

      <Interactive.Div
        name="片尾左 emoji"
        style={{
          position: "absolute",
          left: 56,
          top: 1030,
          width: 180,
          height: 180,
          fontFamily: EMOJI,
          fontSize: 180,
          lineHeight: 1,
          textAlign: "center",
          rotate: "-12deg",
        }}
      >
        {copy.emojiLeft}
      </Interactive.Div>
      <Interactive.Div
        name="片尾右 emoji"
        style={{
          position: "absolute",
          right: 64,
          top: 500,
          width: 180,
          height: 180,
          fontFamily: EMOJI,
          fontSize: 180,
          lineHeight: 1,
          textAlign: "center",
          rotate: interpolate(
            frame,
            [0.3 * fps, 0.6 * fps, 0.9 * fps, 1.2 * fps, 1.5 * fps],
            ["0deg", "22deg", "-10deg", "22deg", "0deg"],
            {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
          ),
        }}
      >
        {copy.emojiRight}
      </Interactive.Div>

      <Interactive.Div
        name="片尾描边大字"
        style={{
          position: "absolute",
          left: 50,
          right: 90,
          top: 1300,
          color: COLORS.orange,
          fontSize: 118,
          fontWeight: 700,
          lineHeight: 1.2,
          letterSpacing: 4,
          textAlign: "center",
          WebkitTextStroke: "18px #4f3b25",
          paintOrder: "stroke fill",
          textShadow: "0 10px 0 rgba(79,59,37,0.35)",
          rotate: "-3deg",
          scale: interpolate(frame, [0.3 * fps, 0.6 * fps, 0.75 * fps], [0.3, 1.12, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
          opacity: interpolate(frame, [0.3 * fps, 0.45 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {copy.bigText}
      </Interactive.Div>
      <Interactive.Div
        name="片尾心情"
        style={{
          position: "absolute",
          left: 80,
          right: 150,
          top: 1462,
          color: COLORS.brown,
          fontSize: 40,
          fontWeight: 600,
          lineHeight: 1.4,
          textAlign: "center",
          opacity: interpolate(frame, [0.8 * fps, 1.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {copy.location}
      </Interactive.Div>
    </AbsoluteFill>
  );
};
