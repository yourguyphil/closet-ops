## Weekly Maintenance

- Review server health.
- Review temperature history.
- Check failed services.
- Check backup status.
- Review storage capacity.
- Review unusual errors.
- Check pending security updates.

## Monthly Maintenance

- Test backup restoration.
- Review public exposure.
- Review credentials and access.
- Review Docker image updates.
- Review unused containers.
- Inspect battery condition.
- Check dust buildup.
- Review power consumption.
- Update infrastructure documentation.

## Troubleshooting Runbooks

### Cannot Access T3 Code

- Check server availability.
- Check Tailscale connectivity.
- Use fallback SSH or remote desktop.
- Check service process.
- Review logs.
- Restart the appropriate service safely.
- Verify authentication.

### Website Is Offline

- Check external availability.
- Check internet connection.
- Check tunnel status.
- Check reverse proxy.
- Check application container.
- Check health endpoint.
- Check database connectivity.
- Review recent deployment.
- Roll back if appropriate.

### Database Connection Failure

- Check PostgreSQL container.
- Check network configuration.
- Check credentials.
- Check disk capacity.
- Check connection limits.
- Review database logs.
- Avoid destructive recovery commands.

### Server Overheating

- Stop unnecessary intensive workloads.
- Check closet ambient temperature.
- Check laptop vents.
- Check fan operation.
- Improve ventilation.
- Perform graceful shutdown if necessary.
- Inspect hardware before resuming operation.

### External HDD Failure

- Stop affected services if needed.
- Check power and USB connection.
- Review SMART information where available.
- Avoid unnecessary writes to a failing drive.
- Restore from verified backups when appropriate.

### Power Outage

- Check UPS status.
- Verify graceful shutdown.
- Restore services in dependency order.
- Verify storage integrity.
- Verify databases.
- Verify public and private service health.

### Failed Backup

- Review logs.
- Check destination capacity.
- Check storage connectivity.
- Check encryption credentials.
- Retry safely.
- Verify backup integrity.
- Perform a restore test.

## Recovery Runbook

Document the recommended restoration order:

1. Hardware and operating system.
2. Network connectivity.
3. Private remote access.
4. Storage mounts.
5. Docker and infrastructure configuration.
6. Databases.
7. Application services.
8. Personal cloud.
9. Reverse proxy and public ingress.
10. Monitoring and backups.
