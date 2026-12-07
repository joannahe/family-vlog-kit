import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from "remotion";
import {DialogueCard} from "./DialogueCard";
import {Media} from "./Media";
import {COLORS, EMOJI, FONT} from "./theme";
import type {Line} from "./types";

export const FullBleed = ({
  src,
  frames,
  label,
  title,
  emoji,
  emojiTop = 330,
  emojiRight = 52,
  subnote,
  lines,
  footnote,
  focus,
  zoom,
  pan,
  mediaName,
}: {
  readonly src: string;
  readonly frames: number;
  readonly label: string;
  readonly title: string;
  readonly emoji?: string;
  readonly emojiTop?: number;
  readonly emojiRight?: number;
  readonly subnote?: string;
  readonly lines: readonly Line[];
  readonly footnote?: string;
  readonly focus?: string;
  readonly zoom?: number;
  readonly pan?: {readonly from: number; readonly to: number; readonly y?: string};
  readonly mediaName?: string;
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: "#6f7f63", fontFamily: FONT}}>
      <Media
        src={src}
        frames={frames}
        name={mediaName ?? "背景画面"}
        focus={focus}
        zoom={zoom}
        pan={pan}
        style={{position: "absolute", inset: 0}}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg,rgba(22,32,16,0.45) 0%,rgba(22,32,16,0.1) 20%,transparent 33%,transparent 66%,rgba(28,32,18,0.5) 82%,rgba(28,32,18,0.78) 100%)",
        }}
      />

      <Interactive.Div
        name="场景标签"
        style={{
          position: "absolute",
          left: 84,
          top: 96,
          padding: "13px 24px",
          color: "#fef9ec",
          backgroundColor: "rgba(72,84,58,0.66)",
          fontSize: 27,
          letterSpacing: 4,
          borderRadius: 40,
        }}
      >
        {label}
      </Interactive.Div>

      <Interactive.Div
        name="描边标题"
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 168,
          color: COLORS.yellow,
          fontSize: 124,
          fontWeight: 700,
          lineHeight: 1.18,
          letterSpacing: 3,
          WebkitTextStroke: "16px #4a3623",
          paintOrder: "stroke fill",
          textShadow: "0 9px 0 rgba(74,54,35,0.35)",
          rotate: "-4deg",
          scale: interpolate(frame, [0, 8, 14], [0.4, 1.1, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
          opacity: interpolate(frame, [0, 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {title}
      </Interactive.Div>

      {subnote ? (
        <div
          style={{
            position: "absolute",
            left: 84,
            top: 344,
            padding: "12px 26px",
            backgroundColor: "rgba(255,251,241,0.9)",
            color: "#6b4e2c",
            fontSize: 28,
            fontWeight: 700,
            borderRadius: 34,
            rotate: "-1deg",
            opacity: interpolate(frame, [5, 12], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [5, 13], ["0px 18px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {subnote}
        </div>
      ) : null}

      {emoji ? (
        <Interactive.Div
          name="场景 emoji"
          style={{
            position: "absolute",
            right: emojiRight,
            top: emojiTop,
            width: 186,
            height: 186,
            fontFamily: EMOJI,
            fontSize: 186,
            lineHeight: 1,
            textAlign: "center",
            rotate: interpolate(frame, [4, 12, 20, 30], ["-20deg", "12deg", "-6deg", "6deg"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            opacity: interpolate(frame, [2, 9], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [2, 10], ["0px 40px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {emoji}
        </Interactive.Div>
      ) : null}

      <DialogueCard lines={lines} footnote={footnote} />
    </AbsoluteFill>
  );
};
