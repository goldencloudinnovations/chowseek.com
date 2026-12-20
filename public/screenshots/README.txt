These four app screenshots are used by the marketing page:

1. search.png   — main map + search bar + natural-language example query
2. results.png  — completed search + map pins + recommendation sheet
3. details.png  — opened place detail showing why the result fits
4. saved.png    — saved searches & places notebook with demo account

Generate them cleanly from chowseek_dart using compile-time demo mode
(9:41 status bar, full bars, 100% battery, Downtown LA, alex.rivera@example.com):

  bash scripts/screenshots/generate.sh ios "<SIMULATOR_UUID>" demo-capture /Users/thavel/Documents/chowseek.com/public/screenshots

The website keeps a graceful placeholder fallback if a screenshot is unavailable.
