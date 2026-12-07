// 示例文案：主题是「秋日捡落叶」。换成旅行、生日、动物园、第一次或居家
// 日常时，只改这里的标题、说明和对话；src/design 的组件不用动。

import type {EndingCopy, Line, SceneCopy} from "../design/types";

const note = (text: string, at: number, until: number, en?: string): Line => ({
  text,
  en,
  at,
  until,
  style: "note",
});
const shout = (text: string, at: number, until: number, en?: string): Line => ({
  text,
  en,
  at,
  until,
  style: "burst",
});
const floatSay = (
  text: string,
  at: number,
  until: number,
  y: number,
  en?: string,
): Line => ({
  text,
  en,
  at,
  until,
  style: "speech",
  x: 50,
  y,
});

export const OPENING: SceneCopy = {
  label: "LEAF HUNT",
  title: "捡落叶",
  emoji: "🍂",
  lines: [
    note(
      "骑上小车，和妈妈去捡秋天。",
      0.6,
      4.6,
      "Ride out with Mom to gather autumn.",
    ),
  ],
};

export const BIGLEAF: SceneCopy = {
  label: "BIG ONE",
  title: "收好大叶子",
  emoji: "🍁",
  lines: [
    note(
      "比脸还大的叶子！",
      0.5,
      4.6,
      "A leaf bigger than my face!",
    ),
  ],
};

export const FULLBAG: SceneCopy = {
  label: "FULL BAG",
  title: "满载回家",
  emoji: "🥰",
  lines: [
    note(
      "袋子鼓鼓的，秋天被装回家。",
      0.5,
      4.6,
      "The bag is full. Autumn comes home with us.",
    ),
  ],
};

export const LOOKUP: SceneCopy = {
  label: "LOOK UP",
  title: "飞机！",
  lines: [
    shout("啊，飞机！", 0.8, 3.8, "Ah, a plane!"),
    note("飞得好高呀。", 4.0, 5.8, "It flies so high."),
  ],
};

export const SWANS: SceneCopy = {
  label: "BLACK SWANS",
  title: "遇见黑天鹅",
  emoji: "👀",
  emojiTop: 300,
  lines: [
    {
      ...note("黑天鹅慢慢游过来。", 0.3, 3.4, "The black swans glide over."),
      x: 50,
      y: 28.5,
    },
    floatSay(
      "能看出来哪个是妈妈、哪个是宝宝吗？",
      1.4,
      6.6,
      34.5,
      "Can you tell which is the mom and which is the baby?",
    ),
  ],
};

export const SELFIE: SceneCopy = {
  label: "BLACK SWANS",
  title: "数一数黑天鹅",
  lines: [
    floatSay("有几只黑天鹅呀？", 0.5, 2.3, 68, "How many black swans are there?"),
    {
      ...shout("五只！", 2.5, 4.4, "Five!"),
      x: 50,
      y: 68,
    },
    floatSay("你喜欢黑天鹅吗？", 4.9, 6.4, 68, "Do you like black swans?"),
    floatSay("喜欢！", 6.6, 7.9, 68, "I do!"),
  ],
};

export const SUNSET: SceneCopy = {
  label: "SUNSET",
  title: "太阳落山",
  lines: [
    note(
      "太阳落山，湖面变成橘色。",
      0.3,
      4.4,
      "The lake turns orange at sunset.",
    ),
  ],
};

export const ENDING: EndingCopy = {
  label: "AUTUMN LEAF DAY",
  headline: "把秋天装进袋子",
  subhead: "和宝宝的捡落叶下午",
  cardTop: "满满一袋",
  cardSub: "黄叶、红叶，还有一片超大的",
  footer: "FAMILY VLOG · AUTUMN",
  bigText: "下次再来捡！",
  location: "满载一袋秋天回家。",
  emojiLeft: "🍂",
  emojiRight: "😊",
};
