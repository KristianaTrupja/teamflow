export type IdeaBoardCategory =
  | "location"
  | "menu"
  | "allergies"
  | "schedule"
  | "music"
  | "general";

export type StickyNote = {
  id: string;
  author: string;
  text: string;
  category: IdeaBoardCategory;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  rotation?: number;
};

export type IdeaReaction = "love" | "party" | "fire" | "clap";

export type ShapeType = "rectangle" | "circle" | "triangle" | "diamond" | "pentagon" | "hexagon" | "star" | "arrow" | "line";

export type FunItemKind = "emoji" | "text" | "shape";

export type TextItemStyle = {
  fontSize: number;
  color: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  bordered: boolean;
  borderWidth: number;
  borderStyle: "solid" | "dashed" | "dotted";
  borderColor: string;
  background: string;
  backgroundOpacity: number;
};

export type ShapeItemStyle = {
  bordered: boolean;
  borderWidth: number;
  borderStyle: "solid" | "dashed" | "dotted";
  borderColor: string;
  background: string;
  backgroundOpacity: number;
};

export type FunItem = {
  id: string;
  kind: FunItemKind;
  value: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  shapeType?: ShapeType;
  textStyle?: TextItemStyle;
  shapeStyle?: ShapeItemStyle;
};

export type DragPayload =
  | { kind: "note"; id: string }
  | { kind: "fun"; id: string }
  | { kind: "tool"; toolKind: FunItemKind; value: string }
  | { kind: "noteTool"; color: string };
