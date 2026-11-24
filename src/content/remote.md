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

- SSH through Tailscale.
- RustDesk or supported Windows RDP through the private network.

Future:

- PiKVM or another hardware-level remote management solution.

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
