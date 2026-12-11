import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";

import { DEVICE_ICONS, detectDeviceType } from "./device-type";
import { discoverEntities, unifiDeviceIds } from "./discovery";
import { formatNumber, formatUptime, toNumber, uptimeSeconds } from "./format";
import { plural, strings } from "./localize";
import { poeSummary } from "./poe";
import { cardStyles } from "./styles";
import type {
  DeviceEntities,
  DeviceType,
  HassDeviceRegistryEntry,
  HomeAssistant,
  UnifiDeviceCardConfig,
} from "./types";

const CARD_TYPE = "unifi-device-card";
const VERSION = "0.1.0";
const CONFIRM_TIMEOUT_MS = 4000;
const TRANSITION_STATES = new Set(["pending", "upgrading", "provisioning", "adopting", "heartbeat_missed"]);
const DEVICE_TYPES: DeviceType[] = ["udm", "gateway", "access_point", "switch", "wlan", "other"];

const isAvailable = (s: string | undefined) => s !== undefined && s !== "unavailable" && s !== "unknown";

export class UnifiDeviceCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: UnifiDeviceCardConfig;
  @state() private _now = Date.now();
  @state() private _confirmRestart = false;

  private _timer?: number;
  private _confirmTimer?: number;

  static styles = cardStyles;

  public setConfig(config: UnifiDeviceCardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    if (config.device_type && !DEVICE_TYPES.includes(config.device_type)) {
      throw new Error(`device_type must be one of: ${DEVICE_TYPES.join(", ")}`);
    }
    this._config = config;
  }

  public getCardSize(): number {
    return 4;
  }

  public getGridOptions() {
    return { columns: 6, min_columns: 6, rows: "auto" };
  }

  static getStubConfig(hass: HomeAssistant): Partial<UnifiDeviceCardConfig> {
    // Explicit flags so the visual editor shows the toggles as switched on.
    return {
      device_id: unifiDeviceIds(hass)[0] ?? "",
      show_connection: true,
      show_uptime: true,
      show_poe: true,
      show_latency: true,
      show_system: true,
      show_led: true,
      show_qr_code: true,
      confirm_restart: true,
    };
  }

  static getConfigForm() {
    const t = strings(document.documentElement.lang || navigator.language).editor;
    const toggles = [
      "show_connection",
      "show_uptime",
      "show_poe",
      "show_latency",
      "show_system",
      "show_led",
      "show_qr_code",
      "confirm_restart",
    ];
    return {
      schema: [
        { name: "device_id", required: true, selector: { device: { filter: { integration: "unifi" } } } },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "name", selector: { text: {} } },
            { name: "icon", selector: { icon: {} } },
          ],
        },
        {
          name: "device_type",
          selector: {
            select: {
              mode: "dropdown",
              options: DEVICE_TYPES.map((value) => ({
                value,
                label: strings(document.documentElement.lang).device_type[value],
              })),
            },
          },
        },
        {
          type: "grid",
          name: "",
          schema: toggles.map((name) => ({ name, selector: { boolean: {} } })),
        },
      ],
      computeLabel: (schema: { name: string }) => t[schema.name] ?? schema.name,
    };
  }

  connectedCallback(): void {
    super.connectedCallback();
    // Minute precision: a tick every 15 s keeps the display at most 15 s behind.
    this._timer = window.setInterval(() => (this._now = Date.now()), 15000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._timer);
    window.clearTimeout(this._confirmTimer);
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    // Only the uptime ticks; skip the tick when nothing shows it.
    if (changed.size === 1 && changed.has("_now")) {
      return Boolean(this.hass && this._config && this._config.show_uptime !== false);
    }
    return true;
  }

  private get _lang(): string {
    return this.hass?.locale?.language ?? this.hass?.language ?? "en";
  }

  private _state(entityId: string | undefined): string | undefined {
    return entityId ? this.hass?.states[entityId]?.state : undefined;
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this._config || !this.hass) return nothing;
    const t = strings(this._lang);
    const config = this._config;

    if (!config.device_id && !config.entities) {
      return html`<ha-card><div class="warning">${t.no_device}</div></ha-card>`;
    }
    const device: HassDeviceRegistryEntry | undefined = config.device_id
      ? this.hass.devices?.[config.device_id]
      : undefined;
    if (config.device_id && !device) {
      return html`<ha-card><div class="warning">${t.device_not_found}</div></ha-card>`;
    }

    const entities = discoverEntities(this.hass, config.device_id, config.entities);
    const type = config.device_type ?? detectDeviceType(device?.model, entities);
    const name = config.name ?? device?.name_by_user ?? device?.name ?? "UniFi";
    const typeLabel = t.device_type[type];
    // WLANs have the model "UniFi WLAN"; don't repeat "WLAN" after it.
    const subtitle = [device?.model, type === "wlan" && device?.model?.includes(typeLabel) ? undefined : typeLabel]
      .filter(Boolean)
      .join(", ");
    const deviceState = this._state(entities.state);
    const offline =
      (entities.state !== undefined && deviceState !== "connected") ||
      (entities.state === undefined && entities.wlan_enabled !== undefined && this._state(entities.wlan_enabled) !== "on");

    return html`
      <ha-card>
        <div class="header" @click=${this._openDevice}>
          <div class="tile ${offline ? "offline" : ""}">
            <ha-icon .icon=${config.icon ?? DEVICE_ICONS[type]}></ha-icon>
          </div>
          <div class="title">
            <div class="name">${name}</div>
            <div class="subtitle">${subtitle}</div>
          </div>
        </div>
        ${config.show_connection !== false ? this._renderConnection(entities, deviceState) : nothing}
        ${config.show_qr_code !== false ? this._renderQrCode(entities) : nothing}
        ${config.show_uptime !== false ? this._renderUptime(entities, offline) : nothing}
        ${config.show_poe !== false ? this._renderPoe(entities) : nothing}
        ${config.show_latency !== false ? this._renderLatency(entities) : nothing}
        ${config.show_system !== false ? this._renderSystem(entities) : nothing}
        ${config.show_led !== false ? this._renderLed(entities) : nothing}
      </ha-card>
    `;
  }

  private _renderConnection(entities: DeviceEntities, deviceState: string | undefined) {
    if (!entities.state && !entities.clients && !entities.wlan_enabled) return nothing;
    const t = strings(this._lang);
    const clients = toNumber(this._state(entities.clients));
    const wlanState = this._state(entities.wlan_enabled);
    const dotClass =
      deviceState === "connected" ? "connected" : TRANSITION_STATES.has(deviceState ?? "") ? "transition" : "";
    return html`
      <div class="row">
        ${entities.state
          ? html`<span class="item"
              ><span class="dot ${dotClass}"></span>${t.state[deviceState ?? "unknown"] ?? deviceState}</span
            >`
          : nothing}
        ${entities.wlan_enabled && !entities.state
          ? html`<span class="item"
              ><span class="dot ${wlanState === "on" ? "connected" : ""}"></span>${wlanState === "on"
                ? t.wlan_on
                : wlanState === "off"
                  ? t.wlan_off
                  : (t.state[wlanState ?? "unknown"] ?? wlanState)}</span
            >`
          : nothing}
        ${clients !== undefined
          ? html`<span class="item value"
              >${plural(
                { one: t.clients_one, other: t.clients_other },
                clients,
                formatNumber(clients, this._lang),
              )}</span
            >`
          : nothing}
      </div>
    `;
  }

  private _renderQrCode(entities: DeviceEntities) {
    if (!entities.qr_code) return nothing;
    const t = strings(this._lang);
    return html`
      <div class="row">
        <button
          class="link"
          ?disabled=${this._state(entities.qr_code) === "unavailable"}
          @click=${() => this._moreInfo(entities.qr_code!)}
        >
          ${t.qr_code}
        </button>
      </div>
    `;
  }

  private _renderUptime(entities: DeviceEntities, offline: boolean) {
    if (!entities.uptime && !entities.restart) return nothing;
    const t = strings(this._lang);
    const seconds = offline ? undefined : uptimeSeconds(this._state(entities.uptime), this._now);
    // A button's state is the time of its last press, "unknown" if never pressed.
    const restartAvailable = this._state(entities.restart) !== undefined && this._state(entities.restart) !== "unavailable";
    return html`
      <div class="row">
        ${entities.uptime
          ? html`<span class="item value">${seconds !== undefined ? formatUptime(seconds) : "–"}</span>`
          : nothing}
        ${entities.restart
          ? html`<button
              class="link ${this._confirmRestart ? "confirm" : ""}"
              ?disabled=${!restartAvailable}
              @click=${this._restart}
            >
              ${this._confirmRestart ? t.restart_confirm : t.restart}
            </button>`
          : nothing}
      </div>
    `;
  }

  private _renderPoe(entities: DeviceEntities) {
    const poe = poeSummary(entities, (id) => this._state(id));
    if (!poe) return nothing;
    const t = strings(this._lang);
    const label = plural(
      { one: t.poe_one, other: t.poe_other },
      poe.ports,
      `${formatNumber(poe.active, this._lang)}/${formatNumber(poe.ports, this._lang)}`,
    );
    return html`
      <div class="row">
        <span class="item">
          ${label}${poe.watts !== undefined
            ? html`: <span class="value">${formatNumber(poe.watts, this._lang, 1)} W</span>`
            : nothing}
        </span>
      </div>
    `;
  }

  private _renderLatency(entities: DeviceEntities) {
    const id = entities.latency.find((e) => isAvailable(this._state(e)));
    if (!id) return nothing;
    const t = strings(this._lang);
    const ms = toNumber(this._state(id));
    if (ms === undefined) return nothing;
    return html`
      <div class="row">
        <span class="item">${t.latency}: <span class="value">${formatNumber(ms, this._lang)} ms</span></span>
      </div>
    `;
  }

  private _renderSystem(entities: DeviceEntities) {
    const cpu = toNumber(this._state(entities.cpu));
    const memory = toNumber(this._state(entities.memory));
    if (cpu === undefined && memory === undefined) return nothing;
    const t = strings(this._lang);
    return html`
      <div class="row">
        ${cpu !== undefined
          ? html`<span class="item">${t.cpu}: <span class="value">${formatNumber(cpu, this._lang)} %</span></span>`
          : nothing}
        ${memory !== undefined
          ? html`<span class="item"
              >${t.memory}: <span class="value">${formatNumber(memory, this._lang)} %</span></span
            >`
          : nothing}
      </div>
    `;
  }

  private _renderLed(entities: DeviceEntities) {
    if (!entities.led) return nothing;
    const t = strings(this._lang);
    const ledState = this._state(entities.led);
    return html`
      <div class="toggle-row">
        <button
          class="toggle"
          role="switch"
          aria-label=${t.led}
          aria-checked=${ledState === "on" ? "true" : "false"}
          ?disabled=${!isAvailable(ledState)}
          @click=${() => this._toggleLed(entities.led!)}
        ></button>
        <span>${t.led}</span>
      </div>
    `;
  }

  private _restart = (ev: Event) => {
    ev.stopPropagation();
    if (!this.hass || !this._config) return;
    const entities = discoverEntities(this.hass, this._config.device_id, this._config.entities);
    if (!entities.restart) return;

    if (this._config.confirm_restart !== false && !this._confirmRestart) {
      this._confirmRestart = true;
      this._confirmTimer = window.setTimeout(() => (this._confirmRestart = false), CONFIRM_TIMEOUT_MS);
      return;
    }
    window.clearTimeout(this._confirmTimer);
    this._confirmRestart = false;
    this.hass.callService("button", "press", { entity_id: entities.restart });
  };

  private _toggleLed(entityId: string) {
    const domain = entityId.split(".", 1)[0];
    this.hass?.callService(domain === "switch" ? "switch" : "light", "toggle", { entity_id: entityId });
  }

  /** Opens Home Assistant's more-info dialog, which shows the QR code image. */
  private _moreInfo(entityId: string) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  private _openDevice = () => {
    if (!this._config?.device_id) return;
    window.history.pushState(null, "", `/config/devices/device/${this._config.device_id}`);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  };
}

if (!customElements.get(CARD_TYPE)) {
  customElements.define(CARD_TYPE, UnifiDeviceCard);
}

declare global {
  interface Window {
    customCards?: { type: string; name: string; description: string; preview?: boolean; documentationURL?: string }[];
  }
}

window.customCards = window.customCards ?? [];
if (!window.customCards.some((c) => c.type === CARD_TYPE)) {
  window.customCards.push({
    type: CARD_TYPE,
    name: "UniFi Device Card",
    description: "Shows a UniFi gateway, access point or switch from the UniFi Network integration.",
    preview: true,
    documentationURL: "https://github.com/eboreg99/ha-unifi-device-card",
  });
}

console.info(`%c UNIFI-DEVICE-CARD %c ${VERSION} `, "color:#fff;background:#1d6fe0", "color:#1d6fe0");
