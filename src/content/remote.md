This is one of the primary reasons for the home server.

The goal is to vibe code from my phone while the home server handles actual development work.

## Core Software

- T3 Code.
- Claude Code.
- Codex CLI.
- Git.
- GitHub CLI.
- Node.js LTS.
- Python.
- Java JDK.
- .NET SDK.
- Docker.
- VS Code.
- Optional Android SDK.

Use official installation documentation and avoid inventing unsupported CLI commands.

## Subscription Strategy

Use the existing Claude and ChatGPT subscriptions through officially supported authentication methods.

- Subscription usage limits still apply.
- Authentication may occasionally require renewal.
- API billing is a separate option if needed.
- Do not store authentication tokens in the public repository.

## Mobile Development Workflow

```
Android Phone
    ↓
T3 Code
    ↓
Private Remote Connection
    ↓
Claude Code / Codex
    ↓
Local Git Repository
    ↓
Code Changes
    ↓
Build & Tests
    ↓
Private Application Preview
    ↓
Review Changes
    ↓
Commit / Pull Request
    ↓
CI/CD Deployment
```

## Parallel Development

- Git worktrees.
- Separate feature branches.
- Separate agent workspaces.
- Avoiding simultaneous conflicting file modifications.
- Reviewing code changes.
- Resource limitations during concurrent builds.

## Fallback Remote Access

Use at least two independent access mechanisms.

Primary:

- T3 Code remote connection.

Fallback:

- SSH through Tailscale (key-only login).
- Moonlight to Sunshine over Tailscale for the desktop.
- RustDesk as an optional independent desktop fallback if Sunshine is unavailable.

Future:

- PiKVM or another hardware-level remote management solution.

## Moonlight Remote Desktop

Use Moonlight when a task needs the actual desktop: an IDE or game engine editor, a browser debugging a UI, or fixing something T3 Code cannot reach. It complements T3 Code and SSH; it does not replace them. Moonlight is the client app. The host side is Sunshine, an open-source streaming server that runs in the laptop's Ubuntu desktop session.

```
Phone / laptop (Moonlight)  ->  Tailscale tailnet  ->  Sunshine on the Ubuntu desktop session
```

Access always goes over Tailscale. Do not forward Sunshine ports on the router and do not publish them through a public tunnel: a remote desktop is full control of the machine.

### Host setup (Sunshine on Ubuntu)

1. Complete the Ubuntu install and Tailscale setup first, and confirm SSH works over the tailnet.
2. Download the Sunshine `.deb` that matches your Ubuntu version from the official LizardByte releases page (linked under Technical Resources) and install it. Asset names change between releases, so do not copy a filename from a guide:

```bash
sudo apt install ./<downloaded-sunshine-package>.deb
```

3. Start Sunshine as a user service and enable it at login, following the Sunshine docs for your version:

```bash
systemctl --user enable --now sunshine
systemctl --user status sunshine
```

4. Open the Sunshine web UI from the laptop itself (`https://localhost:47990`), accept the self-signed certificate, and create the admin username and a strong password on first visit. Treat this UI as an admin console: never expose it beyond the tailnet.
5. Check the Sunshine logs in the web UI to see which capture method and video encoder it chose. Intel integrated graphics can normally hardware-encode through VA-API; if it falls back to software encoding, expect higher CPU use and heat.

### Session requirements for an unattended laptop

Sunshine captures a running graphical session, so the machine has to reach one without anyone typing at it:

- Enable automatic login for your user (Settings, Users). Without it, after a reboot or power outage the machine waits at the login screen and Sunshine is not running. This is another reason not to use full-disk encryption on this machine.
- Automatic login means the desktop is open to anyone with physical access to the closet. Accept that deliberately; the laptop is not in a public space, and secrets should not live on it anyway.
- Keep the lid-close and sleep settings from Power Management so the session never suspends.
- A display must exist for capture. With the lid closed, the internal panel is off. Either keep the closet monitor on the dock powered on, or use an HDMI dummy plug (a few dollars, listed as a conditional item in Shopping). Test with the lid closed before relying on it.
- Ubuntu's default GNOME session may be Wayland. Sunshine supports several capture methods and which one works best depends on your Ubuntu version and graphics driver. If capture fails or input behaves oddly, check the Sunshine docs and try an Xorg session from the login screen. Do not assume it works until you have tested a reboot.

### Pair a client

1. Install Moonlight from the official site or your device's app store (Android phone, tablet, or another computer).
2. Make sure the client is signed in to the same tailnet.
3. Add the host manually by its Tailscale name or `100.x` address, not a LAN address. Automatic discovery does not work across Tailscale.
4. Moonlight shows a PIN. Enter it in the Sunshine web UI under the PIN tab and give the client a name.
5. Start the Desktop entry. On cellular data start with a modest bitrate and resolution and raise them until it stops being smooth. Lower the resolution rather than fighting stutter.

Review paired clients in the Sunshine web UI occasionally and unpair devices you no longer use.

### Troubleshooting

| Symptom                           | Check                                                                                        |
| --------------------------------- | -------------------------------------------------------------------------------------------- |
| Host not found                    | Tailscale connected on both ends, correct tailnet name or `100.x` address, Sunshine running  |
| Pairing PIN rejected              | Enter the PIN quickly in the Sunshine web UI and retry                                        |
| Black screen                      | A display or dummy plug is attached, user is logged in, try a different capture method        |
| Stutter or lag                    | Lower bitrate and resolution, check CPU temperature and encoder choice in the Sunshine logs   |
| Fine on LAN, fails remotely       | Firewall rule for the Tailscale interface, Tailscale connection type (direct vs relayed)      |
| Nothing works after reboot        | Automatic login enabled, `systemctl --user status sunshine`, then fall back to SSH            |

### Firewall

Allow Sunshine only on the Tailscale interface, never on the LAN or the internet. With UFW this is an interface rule, and the ports are listed in the Sunshine docs for your version. Docker-published ports can bypass UFW, so keep database and admin containers bound to localhost or an internal network as described in Backend Infrastructure.

```bash
sudo ufw default deny incoming
sudo ufw allow in on tailscale0
sudo ufw enable
```

Warning: enable UFW only after confirming SSH works over Tailscale, and keep the monitor and keyboard connected until you have tested access after a reboot.

## Development Workspace Organization

```
HomeServer/
├── Projects/
│   ├── Games/
│   ├── Websites/
│   ├── Backend/
│   └── Experiments/
├── Infrastructure/
│   ├── Docker/
│   ├── Scripts/
│   ├── Monitoring/
│   └── ReverseProxy/
├── Logs/
└── BuildArtifacts/
```

## AI Agent Safety

- Run coding agents under a non-administrator account.
- Restrict access to development workspaces.
- Keep personal cloud files inaccessible where possible.
- Do not grant access to backup directories unnecessarily.
- Avoid unrestricted access to production credentials.
- Use separate development database accounts.
- Review destructive commands and deployments.
- Explain that Docker access can effectively grant elevated host privileges.
