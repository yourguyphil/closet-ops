## Windows Settings

| Setting            | Recommendation                           |
| ------------------ | ---------------------------------------- |
| Sleep on AC        | Never                                    |
| Hibernate on AC    | Never                                    |
| Screen timeout     | 5 minutes                                |
| Lid close behavior | Do nothing if supported by safe cooling  |
| Power mode         | Balanced                                 |
| USB power saving   | Adjust for critical storage if necessary |
| Windows updates    | Planned maintenance window               |

## Automatic Startup

Configure and test automatic startup of:

- Tailscale.
- T3 Code.
- Docker services.
- Personal cloud.
- Monitoring.
- Remote access.
- Backup scheduler.

Do not assume Docker Desktop and WSL2 automatically recover without an interactive session. Document and test the chosen startup configuration.

## UPS

Possible brands:

- APC.
- CyberPower.

UPS battery-backed equipment:

- Laptop charger.
- External powered hard drives.
- Network switch.
- Router if physically practical.

Nonessential equipment:

- Monitor.
- Decorative lighting.

- The laptop battery alone does not protect external drives.
- UPS shutdown signaling.
- Graceful shutdown.
- BIOS power-on-after-AC-loss settings.
- Automatic recovery after an outage.
- USB communication with the UPS when supported.

Plug the UPS directly into a suitable grounded outlet according to manufacturer instructions.

Avoid daisy-chained power strips.

## Smart Plug

- TP-Link Tapo P110M or similar.

Use for:

- Measuring power consumption.
- Monitoring auxiliary equipment.
- Optional fan control.

Do not routinely hard-power-off the server through the smart plug.
