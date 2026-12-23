# Atomipedia

**English** · [Bahasa Indonesia](README.id.md)

An interactive periodic table that runs in your browser. Look up all 118 elements, turn their samples in 3D, change the temperature to see what melts, and mix elements in a virtual lab.

![The Atomipedia periodic table](docs/table-en.webp)

## What you can do

- **Browse the table.** Press `/` to search by name, symbol, or atomic number, and Enter to open the result. English and Indonesian names both work in either language. Filter by category, period, or state.
- **Open an element.** Each one has a 3D sample you can turn, a diagram of its electron shells, its main properties, and a short text on what it is and where it is used. Bookmark the ones you want to keep. Bookmarks stay in your browser.
- **Change the temperature.** Move the slider from −273 to 4,000 °C and the table recolors by state. Try gallium at 25 and then at 30 °C.
- **Switch to 3D.** See the whole table as a sphere or a helix.
- **Mix in the lab.** Choose elements and observe them, or pick from a catalog of 57 experiments: 41 reactions, 10 alloys, and 6 mixtures. Good ones to start with are H + O, Cu + Sn, and He + O.

| Element details | Temperature map |
| --- | --- |
| ![Details of bismuth with its 3D sample](docs/details-en.webp) | ![The table colored by state at 1,100 °C](docs/temperature-en.webp) |

![Hydrogen and oxygen forming water in the virtual lab](docs/lab-en.webp)

## Language

Atomipedia opens in English. The **EN / ID** button at the top switches to Indonesian and back, and your choice is remembered. To link straight to one language, add `?lang=en` or `?lang=id` to the address.

## Run it

Download the repository and open `dist/index.html` in a modern browser. That single file contains everything, fonts and images included. Only the links to outside references need a connection.

On a phone, turn it sideways to fit all 18 columns comfortably.

## Build it yourself

You need Node.js 22 and npm.

```sh
npm ci
npm test
npm run build
```

The result is `dist/index.html`. `npm start` serves it at `http://127.0.0.1:8417/` and needs Python 3.

## How far to trust it

The numbers come from CIAAW, PubChem, and the Royal Society of Chemistry. [DATA.md](DATA.md) explains where each one comes from and which values are missing or predicted.

The lab is a set of described scenarios, not a chemistry engine. It shows one possible outcome under the stated conditions and does not calculate amounts, reaction speed, or safety. A combination outside the catalog is reported as not modeled instead of being given a made-up result. **Do not use it to plan real experiments.**

## Project layout

| Path | Contents |
| --- | --- |
| `src/page.html`, `src/style.css`, `src/main.js` | The page, its style, and the table |
| `src/elements.js`, `src/phase.js` | Element data and the state at a given temperature |
| `src/profiles.en.js`, `src/profiles.js` | Element texts in English and Indonesian |
| `src/reactions.js`, `src/reactions.en.js` | Lab scenarios with their sources, and their English text |
| `src/lab.js`, `src/vessel.js` | The lab and the drawing of its vessel |
| `src/detail.js`, `src/specimen.js`, `src/captions.js` | Element details, 3D samples, and their captions |
| `src/posters.js` | Still images for devices without WebGL 2 |
| `src/universe.js`, `src/cosmos.js` | The sphere and helix, the animated atom, and the background |
| `src/i18n.js`, `src/page.id.js` | Language choice and the Indonesian text of the page |
| `tests` | Checks for the data, equations, 3D models, and both languages |

In the code, short texts sit next to each other as `t('English', 'Indonesian')`. The tests fail if a profile, scenario, or page text is missing in one of the languages.

## Built with

[Three.js](https://threejs.org/), [Lucide](https://lucide.dev/), [Inter](https://rsms.me/inter/), [Space Grotesk](https://github.com/floriankarsten/space-grotesk), and [esbuild](https://esbuild.github.io/). The licenses of the bundled libraries and fonts are included at the end of `dist/index.html`.

## License

[MIT](LICENSE). You may use, change, and share Atomipedia, as long as the copyright notice stays with it. The bundled libraries and fonts keep their own licenses.
