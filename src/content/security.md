## Network Security

- Tailscale for private access.
- MFA.
- Device authorization.
- Least-privilege access policies.
- No public database ports.
- No exposed Docker socket.
- No public RDP.
- Minimize public services.
- HTTPS for public websites.

## Application Security

- Authentication.
- Authorization.
- Input validation.
- Rate limiting.
- Secure headers.
- Dependency updates.
- Secret management.
- Separate credentials per project.
- Restrict administrative routes.
- Review public-facing services periodically.

## Host Security

- Supported operating system.
- Automatic security updates with maintenance planning.
- Non-administrator development account.
- File permissions.
- Firewall.
- Encrypted storage where appropriate.
- Secure remote access.
- Recovery credentials stored separately.

## AI Agent Security

The coding agents should not have unrestricted access to:

- Personal cloud storage.
- Personal documents.
- Backup files.
- Production database credentials.
- Other projects unnecessarily.
- Host-level administration.

## Public GitHub Pages Security

This planning website is public unless separately protected.

Never include:

- Actual private IP addresses.
- Passwords.
- API keys.
- Database credentials.
- Authentication tokens.
- Real network secrets.
- Personal documents.
- Actual sensitive infrastructure configurations.

LocalStorage is useful for preferences and planning data, but it is not a secure secret store.

Use placeholders in all documentation examples.
