#!/bin/sh
set -eu

output=site-dist-2026-12-10
if [ "$#" -ge 1 ]; then output="$1"; fi
if [ -e "$output" ]; then
  echo "Output already exists: $output. Choose a new empty path." >&2
  exit 1
fi

mkdir -p "$output/images/site-thumbnails" "$output/assets/fonts" "$output/assets/favicon" "$output/resume/main" "$output/assets/recognition" "$output/assets/reel-studio"
touch "$output/.nojekyll"
cp index.html main.css app.js "$output/"
cp images/site-thumbnails/aquarius-optimized.jpg images/site-thumbnails/forest_fire_source.png images/site-thumbnails/crack-experiment.png images/site-thumbnails/tsp-score.png images/site-thumbnails/pi-assistant-flow.png images/site-thumbnails/balaji-site.jpg images/site-thumbnails/rag-health-diagram.svg images/site-thumbnails/tumor-model-diagram.svg images/site-thumbnails/rag-collab-diagram.svg images/site-thumbnails/data-analyser-diagram.svg images/site-thumbnails/llm-cli-diagram.svg images/site-thumbnails/glove-mouse-diagram.svg images/site-thumbnails/resume-rover-diagram.svg images/site-thumbnails/csps-diagram.svg "$output/images/site-thumbnails/"
cp assets/fonts/SpaceGrotesk-VariableFont_wght.ttf "$output/assets/fonts/"
cp assets/favicon/favicon.svg assets/favicon/favicon-32x32.png assets/favicon/apple-touch-icon.png assets/favicon/site.webmanifest assets/favicon/android-chrome-192x192.png assets/favicon/android-chrome-512x512.png "$output/assets/favicon/"
cp assets/recognition/smartstream-rising-star-2025.pdf assets/recognition/assailing-falcons-best-exhibition-apogee-2023.pdf assets/recognition/sae-aero-design-east-participation-2023.pdf assets/recognition/arms-inventors-challenge.pdf "$output/assets/recognition/"
cp assets/reel-studio/walkthrough.mp4 assets/reel-studio/editor-live-preview.mp4 assets/reel-studio/before-after-frames.png "$output/assets/reel-studio/"
cp resume/main/Rudraksh_Agarwal_Resume.pdf "$output/resume/main/"

echo "Created curated static site at $output"
