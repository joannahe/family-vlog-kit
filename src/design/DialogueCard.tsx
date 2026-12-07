import {Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import type {Line} from "./types";

const Bubble = ({
  line,
  index,
  floating = false,
  typeScale = 1,
}: {
  readonly line: Line;
  readonly index: number;
  readonly floating?: boolean;
  readonly typeScale?: number;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = line.at !== undefined ? Math.round(line.at * fps) : 6 + index * 9;
  const end = line.until !== undefined ? Math.round(line.until * fps) : null;
  const variant = line.style ?? "note";
  const isBurst = variant === "burst";
  const isNote = variant === "note";
  const paper = isBurst ? "#FFDE9B" : isNote ? "#FFF7E4" : "rgba(255,251,241,0.96)";
  const tilt = `${isBurst ? -1.8 : isNote ? 0.4 : index % 2 ? 1.2 : -1}deg`;
  const fontSize = isBurst ? 54 : isNote ? 34 : 40;

  return (
    <div
      style={{
        position: "relative",
        maxWidth: isNote ? 820 : isBurst ? 780 : 860,
        backgroundColor: paper,
        border: isBurst
          ? "4px solid #8f5f27"
          : isNote
            ? "none"
            : "3px solid rgba(143,95,39,0.55)",
        borderLeft: isNote ? "10px solid #e7b666" : undefined,
        borderRadius: isBurst ? 30 : isNote ? 16 : 30,
        padding: isBurst
          ? "26px 42px 28px"
          : isNote
            ? "16px 26px 18px"
            : "22px 32px 24px",
        boxShadow: isBurst
          ? "10px 12px 0 rgba(122,78,26,0.22)"
          : isNote
            ? "0 8px 18px rgba(40,30,10,0.14)"
            : "7px 9px 0 rgba(122,78,26,0.16)",
        opacity:
          end !== null
            ? interpolate(frame, [start, start + 6, end - 6, end], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : interpolate(frame, [start, start + 6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
        scale: interpolate(
          frame,
          [start, start + 10],
          [isBurst ? 0.55 : isNote ? 1 : 0.72, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.back(isBurst ? 2.4 : 1.6)),
          },
        ),
        rotate: isBurst
          ? interpolate(frame, [start, start + 8], ["-7deg", "-1.8deg"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : tilt,
        translate: interpolate(
          frame,
          [start, start + 10],
          [isBurst ? "0px 34px" : isNote ? "0px 18px" : "0px 26px", "0px 0px"],
          {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
        ),
      }}
    >
      <span
        style={{
          fontSize: Math.round(fontSize * typeScale),
          fontWeight: isBurst ? 800 : 600,
          lineHeight: 1.35,
          color: isBurst ? "#4a3218" : isNote ? "#6a5236" : "#3f3325",
        }}
      >
        {line.text}
      </span>
      {line.en ? (
        <div
          style={{
            marginTop: 2,
            fontSize: Math.round((isBurst ? 32 : 26) * typeScale),
            fontWeight: 500,
            lineHeight: 1.3,
            color: "#7c6a52",
          }}
        >
          {line.en}
        </div>
      ) : null}
      {line.emoji ? (
        <span
          style={{
            position: "absolute",
            right: -12,
            top: -26,
            fontSize: 44,
            rotate: "12deg",
          }}
        >
          {line.emoji}
        </span>
      ) : null}
      {isNote ? null : (
        <div
          style={{
            position: "absolute",
            left: floating ? "calc(50% - 13px)" : isBurst ? 40 : 46,
            bottom: isBurst ? -13 : -11,
            width: isBurst ? 30 : 26,
            height: isBurst ? 30 : 26,
            backgroundColor: paper,
            borderRadius: 5,
            rotate: "45deg",
          }}
        />
      )}
    </div>
  );
};

export const DialogueCard = ({
  lines,
  footnote,
  typeScale = 1.08,
}: {
  readonly lines: readonly Line[];
  readonly footnote?: string;
  readonly typeScale?: number;
}) => {
  const frame = useCurrentFrame();
  const footStart = 6 + lines.length * 9 + 4;
  const isFloating = (l: Line) => typeof l.x === "number" && typeof l.y === "number";

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          bottom: 286,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 16,
        }}
      >
        {lines.map((l, i) =>
          isFloating(l) ? null : (
            <Bubble key={i} line={l} index={i} typeScale={typeScale} />
          ),
        )}
        {footnote ? (
          <div
            style={{
              alignSelf: "flex-start",
              padding: "10px 20px",
              borderRadius: 18,
              backgroundColor: "rgba(31,36,20,0.62)",
              color: "#fff3dc",
              fontSize: Math.round(32 * typeScale),
              fontWeight: 600,
              opacity: interpolate(frame, [footStart, footStart + 7], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(
                frame,
                [footStart, footStart + 8],
                ["0px 16px", "0px 0px"],
                {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
              ),
            }}
          >
            {footnote}
          </div>
        ) : null}
      </div>

      {lines.map((l, i) =>
        isFloating(l) ? (
          <div
            key={`float-${i}`}
            style={{
              position: "absolute",
              left: `${l.x}%`,
              top: `${l.y}%`,
              translate: "-50% 0",
              width: "max-content",
              maxWidth: 860,
              zIndex: 6,
            }}
          >
            <Bubble line={l} index={i} floating typeScale={typeScale} />
          </div>
        ) : null,
      )}
    </>
  );
};
