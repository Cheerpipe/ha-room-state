import type { HomeAssistant } from "../ha/types";
import type { TranslationKey } from "../localize/localize";
import type { End, Option, Room } from "../room";
import type { ControlConfig } from "./config";

/** The circle, while a finger takes it somewhere. */
export interface Drag {
  /** Where it is along the card, in percent. */
  x: number;
  /** The moment it would be dropped on. */
  moment: string;
}

/** What the pieces of the card need to draw themselves. */
export interface ControlView {
  config: ControlConfig;
  hass: HomeAssistant;
  room: Room;
  /** Of the card, in pixels. */
  width: number;
  drag: Drag | undefined;
  /** What the room would be at after the drop. */
  preview: Option | undefined;
  shows(element: string): boolean;
  text(key: TranslationKey, values?: Record<string, string>): string;
  setOverlay(id: string): void;
  clearOverlay(): void;
  setEnd(end: End): void;
  grab(ev: PointerEvent): void;
}
