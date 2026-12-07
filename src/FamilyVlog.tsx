import {staticFile} from "remotion";
import {TransitionSeries, linearTiming} from "@remotion/transitions";
import {fade} from "@remotion/transitions/fade";
import {Ending} from "./design/Ending";
import {FullBleed} from "./design/FullBleed";
import {PaperCard} from "./design/PaperCard";
import {PhotoGrid} from "./design/PhotoGrid";
import {SelfieCard} from "./design/SelfieCard";
import {
  BIGLEAF,
  ENDING,
  FULLBAG,
  LOOKUP,
  OPENING,
  SELFIE,
  SUNSET,
  SWANS,
} from "./data/copy";
import {Music} from "./Music";

const IMG = (name: string) => staticFile(`demo/${name}.jpg`);

// 这是一个示例时间线（主题：秋日捡落叶）。换主题时替换素材、文案和分镜，
// 组件与版式可以原样复用。
export const FamilyVlogDemo = () => {
  return (
    <>
      <TransitionSeries name="亲子秋日 vlog 示例">
        <TransitionSeries.Sequence name="出发去捡秋天" durationInFrames={150}>
          <FullBleed
            src={IMG("bike")}
            frames={150}
            label={OPENING.label}
            title={OPENING.title}
            emoji={OPENING.emoji}
            lines={OPENING.lines}
            focus="50% 46%"
            pan={{from: 50, to: 53, y: "46%"}}
            mediaName="骑车出发"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 9})}
        />

        <TransitionSeries.Sequence name="纸卡：蹲着挑叶子" durationInFrames={120}>
          <PaperCard
            src={IMG("crouch")}
            frames={120}
            caption="蹲在叶子堆里，认真挑。"
            emoji="🍂"
            tilt={-2}
            focus="50% 56%"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 9})}
        />

        <TransitionSeries.Sequence name="举起大叶子" durationInFrames={150}>
          <FullBleed
            src={IMG("bigleaf")}
            frames={150}
            label={BIGLEAF.label}
            title={BIGLEAF.title}
            emoji={BIGLEAF.emoji}
            lines={BIGLEAF.lines}
            focus="50% 46%"
            mediaName="举起大叶子"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 9})}
        />

        <TransitionSeries.Sequence name="纸卡：把叶子装进袋子" durationInFrames={120}>
          <PaperCard
            src={IMG("bag")}
            frames={120}
            caption="把叶子装进袋子，凑近看一看。"
            emoji="🍁"
            tilt={2}
            focus="50% 54%"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 9})}
        />

        <TransitionSeries.Sequence name="提着满满一袋回家" durationInFrames={150}>
          <FullBleed
            src={IMG("fullbag")}
            frames={150}
            label={FULLBAG.label}
            title={FULLBAG.title}
            emoji={FULLBAG.emoji}
            lines={FULLBAG.lines}
            focus="50% 52%"
            mediaName="满载回家"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 9})}
        />

        <TransitionSeries.Sequence name="抬头看飞机" durationInFrames={180}>
          <FullBleed
            src={IMG("lookup")}
            frames={180}
            label={LOOKUP.label}
            title={LOOKUP.title}
            lines={LOOKUP.lines}
            focus="50% 44%"
            mediaName="抬头看飞机"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 9})}
        />

        <TransitionSeries.Sequence name="四张秋天" durationInFrames={150}>
          <PhotoGrid
            sources={[
              IMG("canopy"),
              IMG("tree"),
              IMG("sky"),
              IMG("shoes"),
            ]}
            label="AUTUMN LEAVES"
            heading="四种秋天"
            subtitle="抬头是金黄，低头也是。"
            emoji="🍂"
            frames={150}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 9})}
        />

        <TransitionSeries.Sequence name="湖边黑天鹅" durationInFrames={210}>
          <FullBleed
            src={IMG("swans")}
            frames={210}
            label={SWANS.label}
            title={SWANS.title}
            emoji={SWANS.emoji}
            emojiTop={SWANS.emojiTop}
            lines={SWANS.lines}
            focus="50% 50%"
            mediaName="黑天鹅"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 9})}
        />

        <TransitionSeries.Sequence name="竖拍：数黑天鹅" durationInFrames={240}>
          <SelfieCard
            src={IMG("selfie")}
            frames={240}
            label={SELFIE.label}
            title={SELFIE.title}
            lines={SELFIE.lines}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 9})}
        />

        <TransitionSeries.Sequence name="太阳落山" durationInFrames={150}>
          <FullBleed
            src={IMG("sunset")}
            frames={150}
            label={SUNSET.label}
            title={SUNSET.title}
            emoji={SUNSET.emoji}
            lines={SUNSET.lines}
            focus="50% 50%"
            mediaName="夕阳"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 9})}
        />

        <TransitionSeries.Sequence name="纸卡：傍晚的钟楼" durationInFrames={120}>
          <PaperCard
            src={IMG("tower")}
            frames={120}
            caption="天快黑了，钟楼的灯亮了。"
            emoji="🕰️"
            tilt={-1.5}
            focus="50% 52%"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 9})}
        />

        <TransitionSeries.Sequence name="片尾" durationInFrames={150}>
          <Ending copy={ENDING} image={IMG("end-leaves")} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <Music />
    </>
  );
};
