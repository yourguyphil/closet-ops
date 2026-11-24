The goal is to host multiple websites and backend APIs from the laptop.

## Reverse Proxy

Alternatives:

- Traefik.
- Nginx.

- Hostname routing.
- HTTPS termination.
- Reverse proxying.
- Internal container ports.
- Public versus private routes.
- WebSocket support.
- Health endpoints.

## Public Website Hosting

Use Cloudflare Tunnel or an equivalent supported ingress method where appropriate.

```
Public Visitor
    ↓ HTTPS
Public Domain
    ↓
Cloudflare
    ↓
Cloudflare Tunnel
    ↓
Home Server
    ↓
Reverse Proxy
    ↓
Website / API Container
    ↓
Private Database Network
```

Verify ISP terms, upload speeds, tunnel limits, and acceptable usage requirements.

## Private Hosting

Private applications should remain accessible through Tailscale.

Examples:

- Development previews.
- Swagger/OpenAPI pages.
- Database administration.
- Monitoring.
- Personal cloud.
- Internal APIs.
- Experimental applications.

## Hosting Limitations

- Apartment internet outages.
- Upload bandwidth.
- Dynamic IP addresses.
- Power outages.
- Hardware failure.
- ISP restrictions.
- Maintenance downtime.
- Security responsibilities.
- Resource contention with development builds.

Keep mission-critical production workloads on managed hosting when reliability requirements exceed what a home lab can reasonably provide.

GitHub Pages should continue hosting this planning website independently of the home server.
