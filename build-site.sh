#!/bin/sh
set -eu

output=site-dist-2026-12-10
if [ "$#" -ge 1 ]; then output="$1"; fi
if [ -e "$output" ]; then
  echo "Output already exists: $output. Choose a new empty path." >&2
  exit 1
fi

mkdir -p "$output/projects" "$output/images/site-thumbnails" "$output/assets/fonts" "$output/assets/favicon" "$output/resume/research"
touch "$output/.nojekyll"
cp index.html projects.html main.css app.js "$output/"
cp projects/autonomous-landing.html projects/forest-fire.html projects/rag-health.html "$output/projects/"
cp images/site-thumbnails/aquarius-optimized.jpg images/site-thumbnails/forest_fire_source.png images/site-thumbnails/landing-concept.jpg images/site-thumbnails/vision-concept.jpg images/site-thumbnails/systems-concept.jpg images/site-thumbnails/embedded-concept.jpg images/site-thumbnails/optimization-concept.jpg images/site-thumbnails/software-concept.jpg "$output/images/site-thumbnails/"
cp assets/fonts/SpaceGrotesk-VariableFont_wght.ttf "$output/assets/fonts/"
cp assets/favicon/favicon-32x32.png "$output/assets/favicon/"
cp resume/research/Rudraksh_Agarwal_Research_Resume.pdf "$output/resume/research/"

echo "Created curated static site at $output"
