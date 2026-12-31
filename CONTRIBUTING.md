# Contributing to PitBell

## Pull requests

Start from the latest `main` and use a short branch name such as `fix/reconnect` or `feat/settings`. Keep each pull request focused on one change. Use a Conventional Commit title such as `fix(discord): retry interrupted requests`. Explain what changes and how you tested it.

Run the checks below and wait for all required GitHub Actions checks before squash merging. Tests run on pull requests and again on `main`. Deployment is a separate step. Never commit tokens, local configuration or runtime data.

Dependabot checks for updates weekly. Review compatibility and test results before merging dependency changes.

## Local checks

Use Node.js 22.12 or newer and Bash (Git Bash on Windows). Run these commands from the repository root.

```bash
npm ci
npm run check
npm test
```

CI runs on Ubuntu and Windows with Node.js 22. Keep tests independent of Discord credentials.
