# Enterprise release — first implementation wave
Google-only application entry by default, with a temporary server-side AUTH_ALLOW_LEGACY_PASSWORD=true rollback for migration. Existing users and records are not deleted. Do not activate the new release before Google provider verification.

## OAuth activation
- In Google Auth Platform create a Web OAuth client for this application; authorized origin: https://karmayogi-nexus.onrender.com
- Google authorized redirect: https://ffmwbfqyafmnuclsyvry.supabase.co/auth/v1/callback
- Supabase Google provider: enable and enter the client ID and secret in its dashboard (never commit secrets).
- Supabase site URL: https://karmayogi-nexus.onrender.com; allow exact redirect https://karmayogi-nexus.onrender.com/auth/callback
- Verify OAuth in a real browser for existing and new accounts. The trusted database membership determines landing; a Google identity never grants elevated roles.
- Supabase project access was denied to the current connector. No hosted Auth settings or database policies were changed.

## Scope
Separate live navigation and landing for learner, trainer and admin; real organization-scoped audit view for platform admins; current membership view and saved planning scenarios; trainer workflow metrics. Public demo remains isolated for preview and regression testing, and is not the primary entry.
## Release gates
CI lint/typecheck/unit/build/browser; hosted OAuth and logout; user/organization isolation; real storage and AI generation; role provisioning and audit checks; operational backups, monitoring, privacy/retention and load testing. Full user administration, cohort assignments, verified external course feeds, production AI and deployment verification remain release blockers. Do not claim government affiliation or enterprise readiness before these gates pass.

## Subsequent authentication decision
Direct email/password supersedes the earlier Google-first application flow. See [Direct password authentication](DIRECT_PASSWORD_AUTH.md).
