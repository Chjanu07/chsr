#!/usr/bin/env bash
# Usage: bash scripts/push.sh "your commit message"
MSG="${1:-Update CH & SR LLP site}"

[ -f package.json ] || { echo "ERROR: run this from the chsr project folder."; exit 1; }

echo "1/4 Type-checking..."
npx tsc --noEmit || { echo "ERROR: fix the TypeScript errors above before pushing."; exit 1; }

echo "2/4 Git setup..."
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || git init
git branch -M main
if [ -z "$(git config user.name)" ] || [ -z "$(git config user.email)" ]; then
  echo "ERROR: Git does not know who you are. Run these two lines with your details, then run this script again:"
  echo '  git config --global user.name "Your Name"'
  echo '  git config --global user.email "you@example.com"'
  exit 1
fi

echo "3/4 Committing..."
git add -A
if git diff --cached --quiet; then
  echo "Nothing new to commit."
else
  git commit -m "$MSG" || { echo "ERROR: commit failed."; exit 1; }
fi

echo "4/4 Pushing to GitHub..."
if ! git remote get-url origin >/dev/null 2>&1; then
  echo "ERROR: no GitHub remote is set. Create an EMPTY repository on github.com, then run:"
  echo "  git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git"
  echo "and run this script again."
  exit 1
fi
git push -u origin main && echo "Done. Pushed to $(git remote get-url origin)"
