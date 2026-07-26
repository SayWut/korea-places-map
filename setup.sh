#!/usr/bin/env bash
# One-time setup: moves the map files into this folder, renames the page
# to index.html (required so Render serves it at the site root), and
# creates the git repo with a first commit.
#
# Run:  bash setup.sh
set -e
cd "$(dirname "$0")"

# 1. Move the map files in from the trip folder (skips anything already here)
[ -f index.html ] || mv ../places-map.html index.html
for f in places-data-seoul.js places-data-busan.js places-data-jeju.js; do
  [ -f "$f" ] || mv "../$f" "$f"
done

# 2. Init git repo on branch "main" and commit everything
if [ ! -d .git ]; then
  git init -b main 2>/dev/null || { git init && git branch -M main; }
fi
git add -A
git commit -m "South Korea trip places map — static site" || echo "Nothing new to commit."

echo
echo "Done. Next steps:"
echo "  1. Create an EMPTY repo on GitHub (no README) named korea-places-map"
echo "  2. git remote add origin https://github.com/<your-username>/korea-places-map.git"
echo "  3. git push -u origin main"
echo "  4. On render.com: New → Static Site → connect the repo (see README.md)"
