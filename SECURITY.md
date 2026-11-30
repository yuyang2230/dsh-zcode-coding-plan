# Security policy

This plugin starts the official ZCode CLI as a child agent. That agent can read
and modify files and execute commands in the configured working directory.

- Use a dedicated, least-privilege working directory and review consequential
  changes before applying them.
- The default `mode: yolo` is fully automatic. Prefer `plan` or `edit` when human
  approval is required.
- Child processes receive a minimal environment. Unrelated API keys, tokens,
  passwords, and cloud credentials are not inherited. `ZCODE_INHERIT_ENV` is an
  explicit opt-in and should be used sparingly.
- Never commit `zcode-provider-override.json` or credential files. Rotate any key
  that has been exposed.
- Treat model output as untrusted. Validate commands, paths, URLs, and external
  effects with deterministic controls before consequential actions.

## Reporting a vulnerability

Use GitHub's private **Security → Report a vulnerability** flow rather than a
public issue. Do not include credentials or sensitive machine details.
