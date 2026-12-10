#!/bin/sh
set -eu

output=site-dist-2026-12-10
if [ "$#" -ge 1 ]; then output="$1"; fi
if [ -e "$output" ]; then
  echo "Output already exists: $output. Choose a new empty path." >&2
  exit 1
fi

mkdir -p "$output/images/site-thumbnails" "$output/assets/fonts" "$output/assets/favicon" "$output/resume/research"
touch "$output/.nojekyll"
cp index.html main.css app.js "$output/"
cp images/site-thumbnails/aquarius-optimized.jpg images/site-thumbnails/forest_fire_source.png images/site-thumbnails/crack-experiment.png images/site-thumbnails/tsp-score.png images/site-thumbnails/pi-assistant-flow.png images/site-thumbnails/balaji-site.jpg images/site-thumbnails/rag-health-diagram.svg images/site-thumbnails/tumor-model-diagram.svg images/site-thumbnails/rag-collab-diagram.svg images/site-thumbnails/data-analyser-diagram.svg images/site-thumbnails/llm-cli-diagram.svg images/site-thumbnails/glove-mouse-diagram.svg images/site-thumbnails/resume-rover-diagram.svg images/site-thumbnails/csps-diagram.svg "$output/images/site-thumbnails/"
cp assets/fonts/SpaceGrotesk-VariableFont_wght.ttf "$output/assets/fonts/"
cp assets/favicon/favicon-32x32.png "$output/assets/favicon/"
cp resume/research/Rudraksh_Agarwal_Research_Resume.pdf "$output/resume/research/"

echo "Created curated static site at $output"
