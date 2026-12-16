#!/bin/sh
set -eu
cd "$(dirname "$0")"
npm ci --ignore-scripts
for layer in roads populated_places_simple; do
  file=ne_10m_$layer.zip
  curl -fsSLo "$file" "https://naturalearth.s3.amazonaws.com/10m_cultural/$file"
done
sha256sum -c sources.sha256
for layer in roads populated_places_simple; do
  unzip -oq "ne_10m_$layer.zip" '*.shp' '*.dbf'
done
node build.mjs
