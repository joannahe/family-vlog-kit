export type BubbleStyle = "note" | "speech" | "burst";

export type Line = {
  readonly text: string;
  readonly en?: string;
  readonly at?: number;
  readonly until?: number;
  readonly style?: BubbleStyle;
  /** 浮动气泡：画面百分比坐标，适合压在水面、天空等空处 */
  readonly x?: number;
  readonly y?: number;
  readonly emoji?: string;
};

export type SceneCopy = {
  readonly label: string;
  readonly title: string;
  readonly emoji?: string;
  readonly emojiTop?: number;
  readonly emojiRight?: number;
  readonly subnote?: string;
  readonly lines: readonly Line[];
  readonly footnote?: string;
};

export type EndingCopy = {
  readonly label: string;
  readonly headline: string;
  readonly subhead: string;
  readonly cardTop: string;
  readonly cardSub: string;
  readonly footer: string;
  readonly bigText: string;
  readonly location: string;
  readonly emojiLeft: string;
  readonly emojiRight: string;
};
