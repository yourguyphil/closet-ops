Build an attractive simulated server monitoring dashboard as part of the website.

It must clearly state that its initial metrics are illustrative, not actual live server readings.

Example metrics:

- CPU temperature: 48°C.
- CPU utilization: 12%.
- RAM: 5.2 GB / 16 GB.
- Internal SSD usage.
- External HDD usage: 1.2 TB / 4 TB.
- Closet temperature: 24°C.
- Closet humidity.
- HDD temperature.
- Power draw: 28 W.
- Network traffic.
- System uptime.
- Active Docker containers.
- Last successful backup.

Allow manually entering real measurements for planning and comparison.

## Recommended Monitoring Stack

| Software               | Purpose                                 |
| ---------------------- | --------------------------------------- |
| lm-sensors             | CPU and board temperatures on Ubuntu    |
| smartmontools          | Drive SMART health (`smartctl`)         |
| Libre Hardware Monitor | Windows-only, not used on Ubuntu        |
| CrystalDiskInfo        | Windows-only, not used on Ubuntu        |
| Uptime Kuma            | HTTP and service availability           |
| Beszel                 | Resource monitoring where supported     |
| Homepage               | Application directory                   |
| ntfy                   | Push notifications                      |
| Grafana                | Advanced dashboards                     |
| Prometheus             | Metrics collection                      |
| Home Assistant         | Environmental monitoring and automation |

## Alert Policies

| Event               | Example Trigger                             |
| ------------------- | ------------------------------------------- |
| CPU overheating     | Above 90°C for 5 minutes                    |
| Closet overheating  | Above 32°C for 10 minutes                   |
| HDD overheating     | Above 50°C, subject to drive specifications |
| Memory pressure     | Above 90% for 10 minutes                    |
| Storage capacity    | Below 15% remaining                         |
| SMART warning       | Any critical drive health warning           |
| Service unavailable | Failed checks for 3 minutes                 |
| Backup failure      | Any failed scheduled backup                 |
| Power outage        | UPS switches to battery                     |
| Server unreachable  | External heartbeat missing                  |

## Backend Observability

- Structured logs.
- Request IDs.
- HTTP health checks.
- Readiness and liveness concepts.
- Application metrics.
- Database connection pool monitoring.
- Slow query monitoring.
- Error rate.
- API latency.
- Disk usage.
- Log rotation.
