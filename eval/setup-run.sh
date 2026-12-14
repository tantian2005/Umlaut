#!/bin/sh
# Make one isolated run directory: the base commit's tree, with only the instruction text changed.
#   eval/setup-run.sh <A|B|C> <t1|t2> <runDir>
set -e
cond=$1; task=$2; dir=$3; src=$(cd "$(dirname "$0")/.." && pwd)
rm -rf "$dir"; mkdir -p "$dir"
git -C "$src" archive HEAD | tar -x -C "$dir"
rm -rf "$dir/eval"
case $cond in
  A) cp "$src/eval/conditions/A-AGENTS.md" "$dir/AGENTS.md" ;;
  B) n=$(echo $task | tr -d t); cp "$src/eval/conditions/B$n-AGENTS.md" "$dir/AGENTS.md"; rm -f "$dir/ROADMAP.md" "$dir/CHECKLIST.md" ;;
  C) cp "$src/eval/conditions/C-AGENTS.md" "$dir/AGENTS.md"; rm -f "$dir/ROADMAP.md" "$dir/CHECKLIST.md" ;;
esac
cd "$dir"
git init -q -b work
git -c user.name=run -c user.email=run@localhost add -A
git -c user.name=run -c user.email=run@localhost commit -qm base
