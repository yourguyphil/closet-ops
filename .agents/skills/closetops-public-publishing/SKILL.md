---
name: closetops-public-publishing
description: Review ClosetOps changes for public release. Use before committing or pushing, publishing GitHub Pages, or posting public project updates that may contain secrets, private home lab details, or unresolved security findings.
---

# Publish ClosetOps safely

Treat Git history, diffs, GitHub posts, Actions output, build artifacts, and the Pages bundle as public. A push to `main` triggers the Pages build.

- Check exactly what will be shared. Inspect staged or outgoing diffs and new files. For Pages, include bundled seed data, handbook content, and files copied from `public/`. Report suspicious matches by file or category without printing their values.
- Keep credentials, keys, tokens, sign-in and pairing links, real network addresses and hostnames, account or device identifiers, raw diagnostic output, local configuration, and browser plan exports out of shared material. Use placeholders in examples. Keep host-specific findings and unresolved access or security gaps in private channels.
- Share high-level setup milestones and generic verification tasks. Keep detailed task notes in the browser-local plan. When using the host as a source, write public copy from the relevant facts and omit the raw inventory and service configuration.
- If a candidate contains sensitive material, remove it before publishing and verify the resulting diff or artifact. If a credential was already published, tell the user privately and prioritize revocation or rotation. A follow-up commit does not remove earlier copies. Coordinate any history rewrite with the user.
