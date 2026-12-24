import type { TranslationKey } from "../localize/localize";
import type { Room } from "../room";
import type { ControlConfig } from "./config";

/** What the pieces of the card need to draw themselves. */
export interface ControlView {
  config: ControlConfig;
  room: Room;
  moreOpen: boolean;
  momentOpen: boolean;
  shows(element: string): boolean;
  text(key: TranslationKey, values?: Record<string, string>): string;
  setOverlay(id: string): void;
  setMoment(id: string): void;
  toggleMore(): void;
  toggleMoment(): void;
}
