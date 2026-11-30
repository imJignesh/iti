# Blog Sync Git Hook Setup

Follow these steps once for each local clone of the Ignite project.

## 1. Open the project folder

```bash
cd /path/to/ignite
```

Replace `/path/to/ignite` with the location of the project on your computer.

## 2. Pull the latest project changes

Make sure any uncommitted work is committed or stashed first, then run:

```bash
git pull
```

## 3. Enable the project Git hooks

```bash
npm run setup-hooks
```

This needs to be run only once for each local clone.

## 4. Verify the setup

```bash
git config --get core.hooksPath
```

Expected output:

```text
.githooks
```

## What happens during a push?

The hook runs automatically before pushes from these branches:

- `ignitedev`
- `nirmal-seo-fixes`

It checks whether the remote branch contains newer blog data or blog images that are missing locally.

If the local blog data is current, the push continues normally.

If the local blog data is behind, the push is cancelled. Save or stash any uncommitted work, then run the command shown by the hook. For example:

```bash
git pull --rebase origin ignitedev
```

After the pull completes successfully, retry the push.

## Important notes

- `dev`, `main`, and all other branches are excluded from this check.
- Do not bypass the check with `git push --no-verify`.
- If the hook cannot contact the remote repository, it cancels the push so stale blog data cannot be pushed accidentally.
- Each separate clone of the repository must run `npm run setup-hooks` once.
