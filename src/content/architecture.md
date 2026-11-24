Compare Windows 11 with WSL2 against Ubuntu Server.

## Option A: Windows 11 + WSL2

Recommended initial configuration if the laptop supports a maintained Windows version.

Advantages:

- Familiar desktop environment.
- Easy local troubleshooting.
- Windows remote desktop options.
- Native Windows development tools.
- WSL2 for Linux development.
- Docker support.
- Broad development compatibility.

Disadvantages:

- Higher memory overhead.
- Additional unattended startup complexity.
- Windows updates and restarts.
- Docker Desktop may depend on user session configuration.
- WSL2 networking and storage considerations.

## Option B: Ubuntu Server

Potential future configuration.

Advantages:

- Lower overhead.
- Native Docker.
- systemd service management.
- Strong headless operation.
- Better server-oriented automation.
- Simplified Linux networking.

Disadvantages:

- Requires migration.
- Less familiar desktop environment.
- Some Windows-specific development workflows may need alternatives.

Do not recommend keeping an unsupported operating system exposed online.

## Recommendation

Start with the existing supported Windows installation if convenient.

Consider migrating to Ubuntu when unattended hosting becomes more important than desktop convenience.

Avoid unnecessary virtualization layers on an old laptop.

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

- Windows + WSL2 or Ubuntu.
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
