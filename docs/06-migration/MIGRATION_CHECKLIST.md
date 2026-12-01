# Migration checklist

Status: **Proposed** · Use per organisation and per release. Nothing here has been executed.

## Before any change (Phase 0–1, this plan)

- [x] Audit all accessible repositories (2026-12-01)
- [x] Copy the only missing tag of AORMS-Works (`aorms-bridge-d2`) into AORMS-Works (2026-12-01)
- [ ] Owner answers Q-1 … Q-13 ([08-decisions](../08-decisions/README.md))
- [ ] Owner approves ADR-0001 … ADR-0012
- [ ] Owner archives AORMS-Works (stated 2026-12-01); the desktop hub and others only after their code is moved
- [ ] Decide the fate of the earlier AORMS branch (Q-12)

## Per repository move (Phase 3)

- [ ] History preserved (import or rename, never copy-paste)
- [ ] Licence and NOTICE correct for the destination (ADR-0012)
- [ ] CI green in the destination; old CI disabled
- [ ] Layout check: no references across repository boundaries
- [ ] README and `CLAUDE.md` point to this plan

## Per organisation data migration (Phase 4)

- [ ] Backup of the source (Supabase export or desktop hub company file copy) verified readable
- [ ] Dry run into a scratch database; row counts per table match; file hashes match
- [ ] Permissions re-created (roles, assignments, portal access) and spot-checked per role
- [ ] Users invited or migrated; MFA re-enrolled where required
- [ ] Parallel read-only period; cut-over date agreed; rollback window stated

## Per release (Phase 9)

- [ ] Upgrade from the previous version tested (Works: older `.acly` files and the earlier extension; Mobile: previous app ID)
- [ ] Platform-only checks done (Windows UI checklist, device checks)
- [ ] Signed artefacts; release notes with verified/not verified
