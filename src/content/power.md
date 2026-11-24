## Ubuntu Settings

| Setting              | Recommendation                                            |
| -------------------- | --------------------------------------------------------- |
| Automatic suspend    | Off, both on AC and on battery                            |
| Lid close behavior   | Do nothing, only after safe closed-lid cooling is proven  |
| Screen blank         | 5 minutes (the session keeps running)                     |
| Power mode           | Balanced                                                  |
| Automatic login      | On, required for unattended Moonlight access              |
| Security updates     | Automatic, with a planned reboot window                   |

GNOME's Settings app covers suspend and power mode. Lid handling is a systemd-logind setting, so set it explicitly in a drop-in file and reboot to apply it:

```ini
# /etc/systemd/logind.conf.d/lid.conf
[Login]
HandleLidSwitch=ignore
HandleLidSwitchExternalPower=ignore
HandleLidSwitchDocked=ignore
```

A closed laptop traps heat. Follow Cooling & Safety, test a sustained load with the lid closed, and watch the temperatures before leaving it unattended. Check the BIOS (F10 on HP) for any AC-power-loss or battery-charge-limit option; many laptops lack the first, which is a reason to put the laptop on a UPS.

## Automatic Startup

Configure and test automatic startup of:

- Tailscale.
- T3 Code.
- Docker services.
- Personal cloud.
- Monitoring.
- Remote access.
- Backup scheduler.

Docker Engine and Tailscale are systemd services and start at boot; confirm with `systemctl is-enabled docker tailscaled`. Sunshine is a user service and only starts once the user session is logged in, which is why automatic login matters. Test a full power cycle and document the result.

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
