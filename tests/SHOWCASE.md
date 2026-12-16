# Showcase verification · 16 December 2026

The page subtracted an absent header and laid controls over a full-height SVG. Camera bounds used hand-picked focus rectangles and discarded outlying vertices. The new grid reserves space for controls, fits complete selectable country geometries with padding and measures labels against the SVG after the legend appears. Only the selected group is shown in detail views. Country selection moves the camera behind the dialog. Close restores the region.

## Artsakh historical map viewer

The earlier Natural Earth dot overlay has been removed. The Caucasus map retains the unchanged modern country polygons. The dedicated Artsakh entry opens the complete, locally stored `photos/artsakh-administrative-divisions-1994-2020.svg` illustration from [Spesh531 on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Administrative_divisions_of_the_Republic_of_Artsakh_1994-2020.svg), used under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Its contents are embedded as an image and are not altered. The viewer provides pointer drag, keyboard arrow panning, zoom controls, reset, keyboard access and browser history support. The image is explicitly identified as an illustration rather than georeferenced GIS data. The legend and context distinguish historical control, separately claimed territory and present-day internationally recognized borders. No fabricated post-2020 map layer is included.

Historical and current context was cross-checked against the [USC Institute of Armenian Studies map collection](https://dornsife.usc.edu/armenian/initiatives/resources-on-karabakh/maps/), the [Natural Earth disputed-boundary policy](https://www.naturalearthdata.com/about/disputed-boundaries-policy/), the [Karabakh line-of-contact dataset description](https://github.com/mkudamatsu/data_karabakh-map), the [EPRS regional chronology](https://www.europarl.europa.eu/RegData/etudes/ATAG/2023/749774/EPRS_ATA%282023%29749774_EN.pdf), and the [CFR conflict history](https://www.cfr.org/global-conflict-tracker/conflict/nagorno-karabakh-conflict). Gandzasar photo attribution and license appear in [photo credits](../photos/CREDITS.md).

## Browser evidence

| Browser | Viewport | Zoom | Result |
|---|---|---|---|
| Firefox 162.0.1 | 1365×600 | native 100%, 125% | Mexico photo, insignia and Next after scroll passed at both. At 125% the viewport measured 1092×480, DPR 1.25. Enter on the dedicated Caucasus list entry opens the viewer. |
| Edge | 1365×600, 1366×768, 1440×900, 1920×1080, 768×1024, 390×844, 360×740 | CSS equivalents 100%, 125%, 150% | 21/21 passed with reduced motion. Home, all continent and region frames, selected paths and capital boxes, Colorado, three route traces and paper width. |

Run the Edge suite with `SHOWCASE=1 SHOWCASE_SCREENSHOTS=1 node tests/browser_north_america.mjs`. Additional checks passed for viewer keyboard and pointer controls, all 16 North American entries including the USA paper path at 1440 and 390, 39 European and Asian entries at 1440, Tab wrapping, Escape and history navigation. Zero recorded Edge console/network errors. Firefox used a temporary profile and a temporary extension calling `tabs.setZoom`. Screenshots are in screenshots/.

Viewer screenshots: [`artsakh-viewer-desktop.png`](screenshots/artsakh-viewer-desktop.png) and [`artsakh-viewer-mobile.png`](screenshots/artsakh-viewer-mobile.png). The earlier small-dot Caucasus screenshot [`caucasus.png`](screenshots/caucasus.png) is retained for before/after comparison.

## Delivery limits

56 JPEGs total 34,784,830 bytes, largest 1,257,387. Photos load on selection, the 403,974-byte monastery photo is lazy and the overlay adds 5,115 bytes. Static URLs allow browser cache reuse. Production cache headers were not measured. Motion uses finite reveals, camera interpolation, photo positioning, marker pulses, fold shading, state color transitions and route drawing. No physical phone, GPU frame-rate measurement, exhaustive visual overlap audit or live Pages check. Existing third-party credits were retained without a new rights audit.
