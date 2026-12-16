# ATLAS-RETRO-02B verification

The card previously had a viewport-dependent fixed height, non-scrolling flex content, absolutely positioned photo text, and mobile rows fixed to 46%/54%. These constraints let the text and navigation exceed the available height. The main screen also imposed a 670px minimum height plus its header, and selection panes used a separate overflow region.

The main page now grows with its content. Desktop card columns scroll independently within the dynamic viewport; narrow cards scroll as a single document. Photo captions participate in layout, the close control stays outside the scrolling card, and the paper navigation is sticky. Opening a country resets scroll positions. Tab stays in the modal and Escape restores page interaction.

Run from the repository root in PowerShell:

```powershell
$env:ATLAS_VIEWPORT_MATRIX='1'
node tests/browser_north_america.mjs
```

The matrix uses headless Microsoft Edge and local `file://` assets. It divides the viewport dimensions by the zoom factor and adjusts device pixel ratio. These are CSS viewport equivalents of browser zoom, **not actual Firefox/browser toolbar zoom tests**. Native Firefox zoom and physical-device tests remain NOT RUN.

Sizes: 1365×600, 1365×768, 1440×900, 1920×1080, 768×1024, 390×844, 360×740. Factors: 80%, 100%, 110%, 125%, 150%, 200%.

Each configuration covers continent/region/country selection, heading/list separation, horizontal overflow, Mexico and representative long-name/Europe/Asia cards (MEX, DOM, TTO, GEO, ARM, JPN), navigation reached by scrolling, close control, a synthetic long description, America on Paper, all state selections and the three route controls, and the sticky paper exit. The existing full regression follows: all 16 North America data/asset sets at 1440px and 390px, the dedicated USA experience, 39 Europe/Asia cards, modal opening/focus and Escape, and console/network errors.

Screenshots in `screenshots/` show Mexico at the CSS viewport equivalents of 100% and 125% for 1365×600. They are not native Firefox zoom captures.

Results on 2026-12-16: all 42 size/factor combinations passed across resumed runs. A 195px CSS viewport exposed overflow in the paper masthead, resolved by allowing header words and navigation to wrap and removing the inline byline margin on narrow screens. The final narrow-screen rerun covers both phone sizes at every factor. All 16 North America entries, 39 Europe/Asia regression cards, keyboard focus wrapping, Escape, and local image loading passed; console/network errors: 0. JavaScript syntax and Git whitespace checks passed.

The first long matrix process ended during the tablet checks; remaining combinations were resumed with `ATLAS_MATRIX_START` (zero-based configuration index). The complete 42-case matrix did not finish in one process. These automated results do not establish native Firefox zoom acceptance.
