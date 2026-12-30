# Working on this repository

## Start

```sh
npm install      # also sets up the pre-commit hook
npm run dev
```

## One change, one branch

1. `git switch main && git pull`
2. `git switch -c feat/short-name` (or `fix/`, `docs/`, `refactor/`, `chore/`)
3. Commit in small steps with [Conventional Commits](https://www.conventionalcommits.org/): `feat(case): add quote block`.
4. `npm run check && npm run build`
5. Push and open a pull request into `main`. It is merged once CI is green and someone has read it.

The pre-commit hook lints and formats the files you commit. Do not push straight to `main` and do not force-push a
shared branch.

## Where things belong

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
