Start with one API and its data dependencies. Verify resource usage and recovery before adding another stack.

## Supported Application Types

- Java Spring Boot microservices.
- ASP.NET Core APIs.
- Node.js and Express.
- FastAPI and Python.
- React websites.
- Static websites.
- Background workers.
- Scheduled jobs.
- Webhook receivers.
- Small event-driven applications.
- Personal experimental services.

## Infrastructure Stack

| Technology        | Purpose                       |
| ----------------- | ----------------------------- |
| Docker            | Container runtime             |
| Docker Compose    | Service orchestration         |
| PostgreSQL        | Primary relational database   |
| Redis             | Cache and queues              |
| Caddy             | Reverse proxy and HTTPS       |
| Cloudflare Tunnel | Selected public websites      |
| GitHub Actions    | CI/CD                         |
| DBeaver           | Database administration       |
| Flyway            | Java database migrations      |
| EF Core           | .NET database migrations      |
| Alembic           | Python database migrations    |
| Uptime Kuma       | Service monitoring            |
| Homepage          | Internal service directory    |
| Portainer         | Optional container management |

## Project Architecture

```
Reverse Proxy
├── Website A
├── Website B
├── Spring Boot API
├── .NET API
├── FastAPI Service
└── Node.js Service

Private Backend Networks
├── PostgreSQL
├── Redis
└── Background Workers
```

Each project should ideally have:

- Its own Docker Compose definition.
- Its own environment configuration.
- Its own internal network or appropriately scoped shared network.
- Its own credentials.
- Persistent volumes where required.
- Health checks.
- Resource limits.
- Structured logs.
- Database migrations.
- Backup procedures.
- Deployment procedures.
- Rollback procedures.

## Environment Strategy

Keep personal services separate from experimental environments. Use disposable databases for feature branches, a long-lived integration environment for testing migrations, and a separate deployment for any service you depend on.

```
Feature Branch
    ↓
Pull Request
    ↓
Automated Tests
    ↓
Build Container Image
    ↓
Container Registry
    ↓
Deploy to Home Server
    ↓
Health Check
    ↓
Successful Deployment or Rollback
```

## GitHub Actions

Use GitHub Actions for:

- Automated tests.
- Linting.
- Application builds.
- Docker image creation.
- Image publishing.
- Deployment workflows.

Prefer hosted CI builds initially to reduce resource consumption on the laptop.

## Container Registry

Consider:

- GitHub Container Registry.
- Docker Hub.
- Future self-hosted registry.

## Self-Hosted Runners

- Restrict to trusted private repositories.
- Never run untrusted pull request code on the home server.
- Use dedicated service accounts and isolated environments.
- Do not give unnecessary access to personal files or credentials.

## Deployment Practices

- Deploy pinned image versions.
- Avoid relying exclusively on `latest`.
- Maintain previous working versions.
- Perform health checks.
- Define rollback procedures.
- Plan database migrations carefully.
- Avoid destructive automatic migrations without safeguards.

## Developer Utilities

- OpenAPI/Swagger.
- DBeaver.
- Structured application logs.
- Integration tests.
- Disposable test databases.
- Testcontainers where appropriate.
- Playwright.
- Private package registries.
- Forgejo or Gitea.

## Static site container

Build your site before starting the container. Bind the preview to loopback; point the private reverse proxy at it instead of publishing it directly.

```yaml
services:
  website:
    image: nginx:stable-alpine
    ports: ["127.0.0.1:8080:80"]
    volumes: ["./dist:/usr/share/nginx/html:ro"]
```

## Lightweight API smoke endpoint

Save as `server.mjs` and run `node server.mjs` for a local-only smoke test. Deploy a real app with a container health check and no direct public port.

```javascript
import { createServer } from "node:http";
createServer((request, response) => {
  response.writeHead(request.url === "/health" ? 200 : 404);
  response.end();
}).listen(8081, "127.0.0.1");
```
