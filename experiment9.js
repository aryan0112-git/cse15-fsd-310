# Experiment 10: Push Project to GitHub

## Aim

Prepare a clean README and `.gitignore`, then commit and push the MongoDB + Express project to GitHub.

## Requirements

- Git
- GitHub account
- Experiment 9 project

## Setup

1. Open the project folder in VS Code.
2. Ensure `.gitignore` excludes `node_modules` and `.env`.
3. Create a GitHub repository and copy its HTTPS URL.
4. Replace `YOUR-USERNAME` and `YOUR-REPOSITORY` in the remote command with your own values.

## Run

```bash
git push -u origin main
```

## Expected concepts / operations

- README.md
- .gitignore
- git init
- git add
- git commit
- git push

## Git commands

```bash
git init
git add .
git commit -m "Complete practical"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

If the remote already exists, update it with `git remote set-url origin YOUR_REPOSITORY_URL`.

## Notes

- Use the matching source code from the practical booklet.
- Run commands from the correct experiment folder.
- Do not upload `node_modules`, `.env`, passwords, or database credentials to GitHub.
- Add screenshots of successful output if required by your instructor.
