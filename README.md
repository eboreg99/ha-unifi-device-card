# UniFi Device Card

A Home Assistant Lovelace card for UniFi network devices (gateways / UDM, access points, switches) and WLANs from the official [UniFi Network integration](https://www.home-assistant.io/integrations/unifi/).

![Preview](docs/preview.png)

Pick a UniFi device and the card finds its entities on its own. Each group only appears when the device has the data for it:

| Group | Shows | Entities used |
| --- | --- | --- |
| Header | Name, model code, device type | device registry |
| Connection | State and client count; for WLANs the enabled state, read-only | `sensor.*_state`, `sensor.*_clients`, WLAN `switch` |
| QR code | Link that opens the WLAN QR code (WLANs only) | `image.*_qr_code` |
| Uptime | Uptime to the minute (`2w 3d 18h 24m`) and a Restart action | `sensor.*_uptime`, `button.*_restart` |
| PoE | Powered / PoE-capable ports and total power, e.g. `PoE (1/3 Ports): 20 W` | port `sensor.*_poe_power`, `switch.*_poe` |
| Latency | WAN latency (Cloudflare preferred, then Google, Microsoft) | `sensor.*_wan_latency` |
| System | CPU and memory usage | `sensor.*_cpu_utilization`, `sensor.*_memory_utilization` |
| LED | LED on/off toggle | `light.*_led` |

Labels follow the Home Assistant user language (German and English for now).

> [!NOTE]
> The UniFi integration **disables some of these entities by default**: *Clients*, the port *PoE power* sensors, the *WAN latency* sensors and the WLAN *QR code*. Enable them under *Settings → Devices & services → UniFi Network → device → entities* if those groups don't show up. Restart and LED control need an admin account in the integration.

## Installation

### HACS (custom repository)

1. HACS → ⋮ → *Custom repositories* → add `https://github.com/eboreg99/ha-unifi-device-card`, type *Dashboard*.
2. Install *UniFi Device Card* and reload the browser.

### Manual

Download `unifi-device-card.js` from the latest release, copy it to `config/www/`, and add the resource `/local/unifi-device-card.js` (type *JavaScript module*).

## Configuration

The card has a visual editor. In YAML:

```yaml
type: custom:unifi-device-card
device_id: 0123456789abcdef0123456789abcdef
```

| Option | Default | Description |
| --- | --- | --- |
| `device_id` | – | The UniFi device (required) |
| `name` | device name | Overrides the title |
| `icon` | by type | Any `mdi:` icon |
| `device_type` | auto | `udm`, `gateway`, `access_point`, `switch`, `wlan`, `other` |
| `show_connection`, `show_uptime`, `show_poe`, `show_latency`, `show_system`, `show_led`, `show_qr_code` | `true` | Hide single groups |
| `confirm_restart` | `true` | Restart needs a second tap within 4 s |
| `entities` | – | Override the discovered entity per slot: `state`, `clients`, `uptime`, `restart`, `latency`, `cpu`, `memory`, `led`, `qr_code` |

## Development

```bash
npm install
npm run build      # dist/unifi-device-card.js
npm run watch      # rebuild on change
npm test           # unit tests
npm run demo       # then serve demo/ (e.g. python3 -m http.server -d demo) for a mocked preview
```

Commit the rebuilt `dist/unifi-device-card.js` with your changes (CI checks it is current). Publishing a GitHub release also attaches the file to the release, which HACS prefers.

## License

GPL-3.0
