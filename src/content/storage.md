## Layer 1: Internal SSD

Target: 1 TB.

Store:

- Operating system.
- Git repositories.
- Active development projects.
- Docker images.
- Database volumes.
- Build caches.
- Application configuration.

## Layer 2: Primary External HDD

Target: 4–8 TB.

Store:

- Personal cloud files.
- Documents.
- Photos.
- Videos.
- Game assets.
- Archived projects.
- Media.

## Layer 3: Independent Backup HDD

Target: 4 TB or larger, sized according to data and retention needs.

Store:

- Versioned file backups.
- Database exports.
- Server configuration backups.
- Important application state.
- Recovery documentation.

## Layer 4: Off-Site Backup

Use encrypted off-site backups for irreplaceable data.

Options:

- Backblaze B2.
- Another compatible object storage service.
- Rotated external storage kept at another location.

## Storage Organization

```
HomeServer/
├── Projects/
├── Infrastructure/
├── Logs/
└── Data/
    └── Databases/

ExternalData/
├── PersonalCloud/
├── Documents/
├── Photos/
├── Videos/
├── GameAssets/
└── Archives/

ExternalBackup/
├── PersonalCloud/
├── Databases/
├── Projects/
└── ServerConfig/
```

Mount each disk by UUID at a stable path (an `/etc/fstab` entry, with `nofail` on external drives so a missing disk does not block boot). Find UUIDs with `lsblk -f`.

## Backup Strategy

- Three copies of important data.
- Two independent media or storage devices.
- One off-site copy.

Recommended software:

- Restic.
- Kopia.
- Duplicati.

- Versioning.
- Encryption.
- Retention.
- Recovery testing.
- Protection from accidental deletion.
- Protection from ransomware.
- Why RAID is not a backup.
- Why file synchronization is not a backup.
