# Showcase verification · 16 December 2026

The page subtracted an absent header and laid controls over a full-height SVG. Camera bounds used hand-picked focus rectangles and discarded outlying vertices. The new grid reserves space for controls, fits complete selectable country geometries with padding and measures labels against the SVG after the legend appears. Only the selected group is shown in detail views. Country selection moves the camera behind the dialog. Close restores the region.

## Historical layer

[Release v5.1.2 — Natural Earth 1:10m disputed areas](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_10m_admin_0_disputed_areas.geojson) · [public domain](https://www.naturalearthdata.com/about/terms-of-use/). heritage.js contains the unmodified GeoJSON geometry of BRK_NAME Artsakh, NAME Azerbaijan. The dashed contour is the release's generalized depiction of self-administration before September 2023. No precise survey date is asserted. It cannot establish Soviet NKAO limits, wartime control lines, territorial claims or a sovereign boundary. Country geometries and country counts are independent. The base map has coarser resolution.

[Administration, conflict and displacement](https://www.cfr.org/global-conflict-tracker/conflict/nagorno-karabakh-conflict) · [Gandzasar and Armenian heritage](https://www.academia.edu/108894236/A_Very_Brief_History_of_Karabakh) · [photograph and license](../photos/CREDITS.md).

## Browser evidence

| Windows headless browser | Viewport | Zoom | Result |
|---|---|---|---|
| Firefox 162.0.1 | 1365×600 | native 100%, 125% | Mexico photo, insignia and reachability of Next after scroll passed at both. At 125% the viewport measured 1092×480, DPR 1.25. Enter on the historical outline opened its dialog. |
| Edge | 1365×600, 1366×768, 1440×900, 1920×1080, 768×1024, 390×844, 360×740 | CSS equivalents 100%, 125%, 150% | 21/21 passed with reduced motion. Home, all continent and region frames, selected paths and capital boxes, Colorado, three route traces and paper width. |

Run the Edge suite with SHOWCASE set to 1 and node tests/browser_north_america.mjs. Additional checks passed for history back/forward on the Caucasus panel, 16 North American entries including the USA paper path at 1440 and 390, 39 European and Asian entries at 1440, Tab wrapping and Escape. Zero recorded Edge console/network errors. Firefox used a temporary profile and a temporary extension calling tabs.setZoom. Screenshots are in screenshots/.

## Delivery limits

56 JPEGs total 34,784,830 bytes, largest 1,257,387. Photos load on selection, the 403,974-byte monastery photo is lazy and the overlay adds 5,115 bytes. Static URLs allow browser cache reuse. Production cache headers were not measured. Motion uses finite reveals, camera interpolation, photo positioning, marker pulses, fold shading, state color transitions and route drawing. No physical phone, GPU frame-rate measurement, exhaustive visual overlap audit or live Pages check. Existing third-party credits were retained without a new rights audit.
