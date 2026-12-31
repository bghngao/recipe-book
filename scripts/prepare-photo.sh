#!/usr/bin/env bash
# Prepare a local source photo without publishing its metadata or original file.
set -euo pipefail
if [[ $# != 3 || ! $2 =~ ^[a-z0-9-]+$ || ! $3 =~ ^[a-z0-9-]+$ ]]; then
  echo "Usage: $0 source-image recipe-slug photo-name" >&2
  exit 1
fi
out="assets/images/recipes/$2"
mkdir -p "$out"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
for spec in thumb:360:75:61440 display:900:82:204800 full:1800:88:512000; do
  IFS=: read -r size pixels quality limit <<< "$spec"
  file="$tmp/$3-$size.webp"
  while true; do
    convert "$1[0]" -auto-orient -resize "${pixels}x${pixels}>" -colorspace sRGB -strip -quality "$quality" "$file"
    if (( $(wc -c < "$file") <= limit )); then break; fi
    quality=$((quality-6))
    if (( quality < 55 )); then echo "Photo too large. Reduce the source dimensions." >&2; exit 1; fi
  done
done
mv "$tmp"/*.webp "$out/"
