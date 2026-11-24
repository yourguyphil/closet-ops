## PostgreSQL

Use PostgreSQL as the primary relational database.

For trusted personal projects, start with one PostgreSQL instance containing:

- Separate databases.
- Separate application roles.
- Separate credentials.
- Per-project permissions.

- `game_dev`
- `website_dev`
- `personal_apps`
- `experiments`
- `integration_tests`

## Redis

Use Redis for:

- Application caching.
- Session storage.
- Rate limiting.
- Background job queues.
- Temporary data.
- Pub/sub experiments.

Do not recommend eviction policies that could silently discard important queue data.

## Additional Databases

Optional future technologies:

- MySQL.
- MariaDB.
- MongoDB.
- SQL Server.
- SQLite.
- Elasticsearch or OpenSearch.

Do not recommend running everything simultaneously.

## Database Administration

Recommended tools:

- DBeaver.
- pgAdmin.
- RedisInsight.
- CLI tools.

Keep administrative access private through Tailscale or SSH tunneling.

## Database Security

- Never expose PostgreSQL directly to the public internet.
- Avoid shared administrator accounts.
- Use least-privilege application roles.
- Use separate development and production credentials.
- Store credentials outside Git.
- Rotate credentials when necessary.
- Apply database security updates.
- Keep database data on the internal SSD.

## Database Backup

- Nightly PostgreSQL `pg_dump`.
- Separate role and configuration backups as needed.
- Versioned backup storage.
- Daily and weekly retention policies.
- Restore testing.
- Optional WAL archiving.
- Point-in-time recovery for more important workloads.
