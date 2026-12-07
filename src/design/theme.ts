export const COLORS = {
  cream: "#f6f0e4",
  paper: "#fffdf8",
  ink: "#4f3b25",
  body: "#554d3f",
  brown: "#6b5c45",
  sage: "#e5ebd8",
  sageDeep: "#aebd97",
  yellow: "#ffd45c",
  orange: "#ffc36b",
  amber: "#a07a4a",
  blush: "#f9ddd3",
  peach: "#ffefd7",
} as const;

export const FONT = '"Hiragino Sans GB", "PingFang SC", "Arial", sans-serif';
export const EMOJI = '"Apple Color Emoji", "Hiragino Sans GB", sans-serif';
export const LATIN = '"Arial", "Helvetica Neue", sans-serif';

// 1080×1920 竖屏的保守安全区：底部平台控件、右侧按钮不要压字
export const SAFE = {
  bottom: 370,
  right: 160,
  captionBottom: 286,
} as const;
