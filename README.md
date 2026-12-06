# FloraDesk

FloraDesk is a simple plant nursery dashboard built with vanilla HTML, CSS, and JavaScript. It helps track plant inventory, view stock stats, and check local weather for watering decisions.

## Features

- Dashboard overview (total references, total quantity, stock value, critical stock)
- Plant inventory list with search, category filter, and sorting
- Add and delete plants
- Inventory persistence with browser `localStorage`
- Weather lookup by city (Open-Meteo API) with a watering suggestion
- Default plant and city data loaded from local JSON files

## Tech Stack

- HTML, CSS, JavaScript (ES modules)
- [Axios](https://axios-http.com/)
- [SweetAlert2](https://sweetalert2.github.io/)
- [Falling Leaves](https://www.npmjs.com/package/falling-leaves)
- [Open-Meteo API](https://open-meteo.com/)
- [Cities-DataBase](https://simplemaps.com/data/ma-cities)

## Project Structure

```text
.
├── index.html
├── assets/
├── css/
│   └── style.css
├── src/
│   ├── main.js      # App entry point and events
│   ├── script.js    # App logic
│   ├── api.js       # Data/API fetching
│   ├── ui.js        # DOM rendering/helpers
│   └── storage.js   # localStorage helpers
├── data/
│   ├── plants.json
│   └── cities.json
└── 
```

## Run Locally

This is a static project (no build step). Serve the folder with any static server:

```bash
npx serve .
or
python3 -m http.server 8000
```

Then open the local URL shown in the terminal.

## Notes

- Added/removed plants are saved in your browser's `localStorage`.
- To reset the inventory to the default data, clear the `plants` key in browser Local Storage and refresh the page.

