import {
  AbsoluteFill,
  CanvasImage,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {COLORS, FONT, LATIN} from "./design/theme";

const IMG = (name: string) => staticFile(`demo/${name}.jpg`);

const Card = ({
  src,
  caption,
  top,
  rotate,
  focus,
  name,
}: {
  readonly src: string;
  readonly caption: string;
  readonly top: number;
  readonly rotate: string;
  readonly focus?: string;
  readonly name: string;
}) => (
  <Interactive.Div
    name={name}
    style={{
      position: "absolute",
      left: 720,
      top,
      width: 300,
      height: 400,
      padding: 12,
      backgroundColor: COLORS.paper,
      borderRadius: 4,
      rotate,
      boxShadow: "0 18px 40px rgba(120,80,30,0.16)",
    }}
  >
    <div
      style={{
        width: 276,
        height: 330,
        overflow: "hidden",
        borderRadius: 3,
        backgroundColor: "#e9e0cc",
      }}
    >
      <CanvasImage
        src={src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: focus ?? "50% 50%",
        }}
      />
    </div>
    <div
      style={{
        position: "absolute",
        left: 12,
        right: 12,
        bottom: 14,
        textAlign: "center",
        color: "#6b5c45",
        fontSize: 30,
        fontWeight: 600,
        lineHeight: 1.3,
      }}
    >
      {caption}
    </div>
  </Interactive.Div>
);

export const FamilyVlogCover = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.cream, fontFamily: FONT}}>
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          right: -280,
          top: -260,
          borderRadius: "50%",
          backgroundColor: COLORS.sage,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          left: -220,
          bottom: -240,
          borderRadius: "50%",
          backgroundColor: "#f3dfba",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 66,
          top: 58,
          padding: "12px 24px",
          backgroundColor: "rgba(229,235,216,0.92)",
          color: "#6b7a52",
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: 2,
          borderRadius: 30,
        }}
      >
        亲子 vlog 模板
      </div>

      <Interactive.Div
        name="封面标签"
        style={{
          position: "absolute",
          left: 66,
          top: 136,
          color: COLORS.amber,
          fontFamily: LATIN,
          fontSize: 26,
          letterSpacing: 5,
        }}
      >
        AUTUMN LEAF DAY
      </Interactive.Div>

      <Interactive.Div
        name="封面主标题"
        style={{
          position: "absolute",
          left: 56,
          top: 176,
          color: "#ffc36b",
          fontSize: 158,
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: 4,
          WebkitTextStroke: "18px #4f3b25",
          paintOrder: "stroke fill",
          textShadow: "0 12px 0 rgba(79,59,37,0.28)",
          rotate: "-3deg",
          scale: interpolate(frame, [0, 10, 18], [0.55, 1.06, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
        }}
      >
        捡落叶
      </Interactive.Div>

      <Interactive.Div
        name="封面副标题"
        style={{
          position: "absolute",
          left: 62,
          top: 366,
          color: COLORS.body,
          fontSize: 64,
          fontWeight: 700,
          letterSpacing: 2,
        }}
      >
        把秋天装进袋子
      </Interactive.Div>

      <div
        style={{
          position: "absolute",
          right: 66,
          top: 212,
          padding: "14px 22px",
          backgroundColor: COLORS.yellow,
          color: "#4a3218",
          fontSize: 34,
          fontWeight: 800,
          borderRadius: 14,
          rotate: "5deg",
          boxShadow: "5px 6px 0 rgba(122,78,26,0.18)",
        }}
      >
        AI 占位图
      </div>

      <Interactive.Div
        name="封面主相纸"
        style={{
          position: "absolute",
          left: 58,
          top: 500,
          width: 560,
          height: 820,
          padding: 16,
          backgroundColor: COLORS.paper,
          borderRadius: 5,
          rotate: "-3deg",
          boxShadow: "0 26px 60px rgba(120,80,30,0.2)",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 222,
            top: -24,
            width: 250,
            height: 52,
            backgroundColor: "rgba(255,212,92,0.55)",
            rotate: "-3deg",
            borderLeft: "2px dashed rgba(160,122,74,0.25)",
            borderRight: "2px dashed rgba(160,122,74,0.25)",
          }}
        />
        <div
          style={{
            width: 528,
            height: 720,
            overflow: "hidden",
            borderRadius: 3,
            backgroundColor: "#e9e0cc",
          }}
        >
          <CanvasImage
            name="封面主图"
            src={IMG("cover-main")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 42%",
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 16,
            right: 16,
            bottom: 18,
            textAlign: "center",
            color: "#6b5c45",
            fontSize: 34,
            fontWeight: 600,
          }}
        >
          宝宝捡叶子的下午
        </div>
      </Interactive.Div>

      <Interactive.Div
        name="封面右上相纸"
        style={{
          position: "absolute",
          left: 720,
          top: 500,
          width: 300,
          height: 400,
          padding: 12,
          backgroundColor: COLORS.paper,
          borderRadius: 4,
          rotate: "2.5deg",
          boxShadow: "0 18px 40px rgba(120,80,30,0.16)",
        }}
      >
        <div
          style={{
            width: 276,
            height: 330,
            overflow: "hidden",
            borderRadius: 3,
            backgroundColor: "#e9e0cc",
          }}
        >
          <CanvasImage
            name="封面副图一"
            src={IMG("bag")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 50%",
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 12,
            right: 12,
            bottom: 14,
            textAlign: "center",
            color: "#6b5c45",
            fontSize: 30,
            fontWeight: 600,
          }}
        >
          把叶子装进袋子
        </div>
      </Interactive.Div>

      <Card
        src={IMG("end-leaves")}
        caption="满满一袋秋天"
        top={930}
        rotate="-2deg"
        focus="50% 46%"
        name="封面右下相纸"
      />

      <Interactive.Div
        name="封面左贴纸"
        style={{
          position: "absolute",
          left: 70,
          top: 1100,
          padding: "16px 26px",
          backgroundColor: COLORS.yellow,
          border: "4px solid #4f3b25",
          borderRadius: 18,
          color: "#4a3218",
          fontSize: 40,
          fontWeight: 800,
          rotate: "-3deg",
          boxShadow: "7px 8px 0 rgba(122,78,26,0.2)",
        }}
      >
        一袋秋天
      </Interactive.Div>

      <div
        style={{
          position: "absolute",
          left: 66,
          top: 1350,
          right: 120,
          color: "#7a6248",
          fontSize: 30,
          fontWeight: 600,
          lineHeight: 1.4,
        }}
      >
        示例素材由 AI 生成，可替换成你家宝宝的照片。
      </div>

    </AbsoluteFill>
  );
};
