#!/bin/sh
# Package the graded master for desktop and mobile playback.
set -eu
master=${1:?Pass the graded master MP4}
staging=$(mktemp -d ./.tower-film.XXXXXX)
trap 'rm -rf "$staging"' EXIT
for size in desktop mobile; do
  case "$size" in
    desktop) width=1248; rate=9000k; buffer=12000k; name=torre-do-amanhecer-ao-anoitecer ;;
    mobile) width=720; rate=2600k; buffer=3900k; name=torre-dia-mobile ;;
  esac
  ffmpeg -y -v error -threads 2 -i "$master" -map 0:v:0 -an \
    -vf "scale=$width:-2:flags=lanczos" -c:v libx264 -preset fast -threads 3 \
    -crf 20 -maxrate "$rate" -bufsize "$buffer" -g 12 -keyint_min 12 \
    -sc_threshold 0 -movflags +faststart "$staging/$name.mp4"
done
ffmpeg -y -v error -i "$staging/torre-do-amanhecer-ao-anoitecer.mp4" \
  -frames:v 1 -quality 87 "$staging/torre-amanhecer.webp"
mv "$staging"/*.mp4 public/film/
mv "$staging/torre-amanhecer.webp" public/brand/
