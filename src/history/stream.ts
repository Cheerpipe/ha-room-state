/** Reads the history and keeps it up to date, like Home Assistant's charts. */
import type { HomeAssistant } from "../ha/types";
import { mergeHistories, type Histories } from "./data";

export interface Request {
  entityIds: string[];
  start: Date;
  /** Without an end, it goes on with what happens from now on. */
  end?: Date;
  attributes: boolean;
}

interface StreamMessage {
  states: Histories;
}

export class HistoryStream {
  histories: Histories = {};

  loading = true;

  failed = false;

  private _key = "";

  private _connection?: HomeAssistant["connection"];

  private _stop?: () => void;

  private readonly _changed: () => void;

  constructor(changed: () => void) {
    this._changed = changed;
  }

  update(hass: HomeAssistant, request: Request): void {
    const { entityIds, start, end, attributes } = request;
    const key = JSON.stringify([entityIds, start, end, attributes]);
    if (key === this._key && this._connection === hass.connection) return;
    this.stop();
    this._key = key;
    this._connection = hass.connection;
    this.histories = {};
    this.failed = false;
    this.loading = entityIds.length > 0;
    if (!entityIds.length) return;

    let stopped = false;
    const subscription = hass.connection.subscribeMessage<StreamMessage>(
      ({ states }) => {
        if (stopped) return;
        this.histories = mergeHistories(this.histories, states);
        this.loading = false;
        this._changed();
      },
      {
        type: "history/stream",
        entity_ids: entityIds,
        start_time: start.toISOString(),
        ...(end ? { end_time: end.toISOString() } : {}),
        minimal_response: !attributes,
        no_attributes: !attributes,
        significant_changes_only: false,
      },
    );
    this._stop = () => {
      stopped = true;
      subscription.then((unsubscribe) => unsubscribe()).catch(() => undefined);
    };
    subscription.catch(() => {
      if (stopped) return;
      this.failed = true;
      this.loading = false;
      this._changed();
    });
  }

  stop(): void {
    this._stop?.();
    this._stop = undefined;
    this._key = "";
  }
}
