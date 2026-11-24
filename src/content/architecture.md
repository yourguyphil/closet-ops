The decision: wipe the laptop's Windows installation and run Ubuntu Desktop LTS as the single host operating system. Windows 11 with WSL2 was the original starting point; it is kept below as the considered alternative.

## Decision: Ubuntu Desktop LTS

Use the Desktop edition, not Ubuntu Server. Moonlight streams a real graphical session (see Moonlight Remote Desktop under Remote Development), and that session needs a desktop environment, a display server and a logged-in user. Everything else still runs headless: Docker, PostgreSQL, Redis and T3 Code do not care that a desktop is installed, and the desktop's idle memory cost (roughly 1 GB or more) is the price of GUI access.

Why Ubuntu over the existing Windows install:

- Docker Engine runs natively under systemd with no WSL2 layer or Docker Desktop login session.
- Services start at boot without an interactive Windows session.
- Lower idle overhead on an 8 GB machine.
- Updates are scheduled and mostly restart-free, instead of forced Windows restarts.
- Server tooling (`ufw`, `systemd`, `journalctl`, `smartctl`) is the same you would use on a future dedicated server.

Trade-offs to accept:

- Windows-only tools stop working on this machine (Libre Hardware Monitor, CrystalDiskInfo, Docker Desktop). Linux equivalents are listed under Monitoring.
- Wiping is hard to reverse. Keep Windows recovery media if you might want to return.
- Some laptop-specific features (fingerprint reader, tablet rotation, some function keys) may be unsupported. None are needed for a server; test in the live session first.
- Windows-specific game or .NET tooling must run through cross-platform equivalents or on your main computer.

## Wipe and Install Ubuntu

Do the hardware work first. A RAM or SSD upgrade after installing Ubuntu means reinstalling or cloning, so verify, upgrade and then install.

### Before wiping

1. Run the verification commands in Hardware (Windows PowerShell) and record the real specs in the inventory editor. This is the last chance to read Windows-side details.
2. Update the BIOS while Windows is still installed. HP delivers BIOS updates as Windows installers, and this is far easier than updating later. Do not interrupt a BIOS update or run it on battery below the recommended charge.
3. Copy anything you want to keep to another disk. Reformatting the internal SSD erases everything on it, including the recovery partition.
4. If you might return to Windows, create HP or Windows recovery media first (HP Cloud Recovery Tool or the Windows media creation tool) on a separate USB drive.
5. If Windows device encryption or BitLocker is on, you do not need to preserve the key for a full wipe, but keep it if you might ever need to read the old disk.

### Create the installer

1. Download Ubuntu Desktop LTS from the official page (linked under Technical Resources). Prefer the LTS release.
2. Verify the ISO against the published SHA256 checksum:

```powershell
Get-FileHash .\ubuntu-desktop.iso -Algorithm SHA256
```

3. Write the ISO to a 16 GB or larger USB drive with a tool such as balenaEtcher or Rufus (GPT partition scheme, UEFI target). This erases the USB drive.

### Install

1. Restart and open the HP startup menu with Esc, then choose Boot Device Options (F9) and select the USB drive. F10 opens BIOS setup if you need to change boot order.
2. Choose Try Ubuntu first. In the live session, confirm the display, trackpad, keyboard, Wi-Fi, and Ethernet through the dock all work. Stop here if something critical fails.
3. Run the installer. Choose a normal installation with updates, and erase the entire disk (this wipes Windows). Use a strong user password.
4. Disk encryption decision: encrypting the system disk protects data if the laptop is stolen, but the passphrase must be typed at every boot, so the machine cannot recover unattended after a power outage. For an always-on closet server, a reasonable default is no full-disk encryption on the OS disk, keep secrets out of the plan, and encrypt backups with Restic or Kopia instead. Revisit if the server will hold sensitive personal files.
5. Finish, remove the USB drive and reboot.

### First boot checklist

Run these on the console or over SSH once the network is up:

```bash
sudo apt update && sudo apt full-upgrade
sudo apt install openssh-server lm-sensors smartmontools
sudo systemctl status ssh
```

Then, in order:

1. Reboot and confirm the machine returns to the login screen unaided.
2. Set a static DHCP reservation for the laptop in your router so its LAN address does not change.
3. Install Tailscale, Docker Engine and Sunshine using each project's official instructions (linked under Technical Resources). Remote Development covers Tailscale access, SSH hardening and Sunshine.
4. Configure lid and sleep behaviour (Power Management) before the laptop goes into the closet.
5. Record idle temperature and power draw in the thermal log as the baseline for the new operating system.

## Alternative: Windows 11 + WSL2

The original starting configuration if you decide not to wipe the laptop. Not the current plan.

Advantages:

- Familiar desktop environment.
- Windows remote desktop options.
- Native Windows development tools.
- WSL2 for Linux development and Docker support.

Disadvantages:

- Higher memory overhead.
- Unattended startup depends on user-session configuration.
- Windows updates and restarts.
- Docker Desktop and WSL2 networking and storage considerations.

Do not keep an unsupported operating system exposed online, whichever option you choose.

## Recommendation

Install Ubuntu Desktop LTS on the existing hardware after verifying specs and completing RAM and SSD upgrades.

Avoid unnecessary virtualization layers on an old laptop. If a future dedicated server replaces this machine, reuse the same Ubuntu and Docker configuration there.

## Private Access

Devices:

- Android phone.
- Tablet.
- Main computer.
- Other trusted personal devices.

Connection:

- Tailscale private network.

Private services:

- T3 Code.
- Claude Code and Codex.
- SSH.
- Remote desktop.
- Database administration.
- Personal cloud.
- Monitoring dashboard.
- Internal development previews.
- Docker administration.
- Internal APIs.

## Public Access

Public website visitors:

- HTTPS.
- Public domain.
- Cloudflare Tunnel or equivalent.
- Reverse proxy.
- Explicitly selected websites and APIs.

## Internal Infrastructure

HP laptop:

- Ubuntu Desktop LTS.
- Docker.
- Docker Compose.
- Reverse proxy.
- PostgreSQL.
- Redis.
- Application containers.
- Development workspaces.
- Monitoring.
- Personal cloud.

## Storage

- Internal SSD for active repositories and database storage.
- External HDD for personal cloud files.
- Independent backup HDD.
- Encrypted off-site backup.

## Architecture Principles

- No public database ports.
- No public Docker socket.
- No public SSH or RDP unless explicitly justified and properly secured.
- Private administration interfaces.
- Separate public application networks.
- Isolated database networks.
- Least-privilege access.
- Persistent data volumes.
- Versioned backups.
- Automatic service recovery.

Make this architecture interactive.

Allow users to select a component to see its purpose, dependencies, access requirements, and configuration notes.
