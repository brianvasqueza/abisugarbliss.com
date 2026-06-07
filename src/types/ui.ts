import type { CSSProperties, MouseEventHandler, ReactNode } from "react";

export type WithChildren = {
  children: ReactNode;
};

export type InlineStyle = {
  style?: CSSProperties;
};

export type ButtonClickHandler = MouseEventHandler<HTMLButtonElement>;
