# Atomipedia

**English** · [Bahasa Indonesia](README.id.md)

An interactive periodic table that runs in your browser. Look up all 118 elements, turn their samples in 3D, change the temperature to see what melts, and mix elements in a virtual lab.

**[Open Atomipedia on itch.io](https://xhmrnz.itch.io/atomipedia)**, free and right in your browser.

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

The quickest way is the [itch.io page](https://xhmrnz.itch.io/atomipedia): click **Run tool** and it starts, with nothing to download.

To keep your own copy, download the repository and open `dist/index.html` in a modern browser. That single file contains everything, fonts and images included. Only the links to outside references need a connection.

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

## Sources

These are the references behind the data, the texts, and the lab. The app also links to the data sources from each element and the guide, and to the matching page under each lab result.

### Element data

| Source | Used for |
| --- | --- |
| [IUPAC](https://iupac.org/what-we-do/periodic-table-of-elements/) | Layout of the table and [the names of elements 113, 115, 117, and 118](https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/) |
| CIAAW | [Atomic weights](https://ciaaw.org/abridged-atomic-weights.htm) and [isotopes of radioactive elements](https://ciaaw.org/radioactive-elements.htm) |
| [PubChem](https://pubchem.ncbi.nlm.nih.gov/periodic-table/) | Density, electronegativity, melting and boiling points, electron configurations, categories, and English names ([data](https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/JSON), [paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC8276875/)) |
| [Royal Society of Chemistry](https://periodic-table.rsc.org/) | Forms and uses, phase exceptions, and the configuration of lawrencium |
| [Indonesian Ministry of Education](https://repositori.kemendikdasmen.go.id/12033/1/KIM-F.%20Tata%20Nama%20Senyawa%20dan%20Perhitungan%20Kimia.pdf) | Indonesian element names |
| OpenStax | Background on [electron configurations](https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations), [activation energy](https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory), and [phase diagrams](https://openstax.org/books/chemistry-2e/pages/10-4-phase-diagrams) |

### Research behind the element texts

| Elements | Reading |
| --- | --- |
| Be, Au | NASA explains the choice of [gold-coated beryllium mirrors for the James Webb telescope](https://science.nasa.gov/mission/webb/science-overview/science-explainers/telescope-overview/). |
| Kr, Cs, Yb | [The 1960 definition of the meter from the BIPM](https://www.bipm.org/en/-/resolution-cgpm-11-6), [definitions of the SI units from NIST](https://www.nist.gov/pml/special-publication-330/sp-330-section-2), and [atomic clocks based on optical lattices](https://www.nist.gov/optical-physics-and-communications/optical-lattices). |
| Xe | [The ion propulsion system on the Dawn spacecraft](https://science.nasa.gov/mission/dawn/technology/spacecraft/). |
| Gd, Er, Hf | [The magnetocaloric effect](https://www.aps.anl.gov/APS-Science-Highlight/2007/giant-magnetocaloric-materials-could-have-large-impact-environment), [signal amplification in optical fiber](https://www.lehigh.edu/imi/teched/GlassInEnergy/Lecture12_LaserGlass.pdf), and [dielectric materials for transistor gates](https://www.nist.gov/publications/relation-between-crystalline-phase-electronic-structure-and-dielectric-properties-high). |
| As, Hg, Pb, Rn | [NIEHS on arsenic](https://www.niehs.nih.gov/health/topics/agents/arsenic), [the EPA on mercury exposure](https://www.epa.gov/mercury/how-people-are-exposed-mercury), [the WHO on lead](https://www.who.int/news-room/questions-and-answers/item/chemical-safety-lead-poisoning), and [the USGS on radon monitoring](https://cmgds.er.usgs.gov/services/measuring-device.php?id=92). |
| At, Ac | [Astatine in targeted alpha therapy](https://pubmed.ncbi.nlm.nih.gov/41765488/). |
| Pa, U | [An ocean study using protactinium and thorium isotopes](https://ntrs.nasa.gov/api/citations/20205004435/downloads/PLernerEGU2020OntheInfluencePresentation.pdf) and [dating rocks through radioactive decay](https://www.usgs.gov/educational-resources/geologic-age-using-radioactive-decay-determine-geologic-age). |
| Pu, Am, Cm | [Power sources for spacecraft](https://science.nasa.gov/planetary-science/programs/radioisotope-power-systems/about-plutonium-238/), [ionization smoke detectors](https://www.epa.gov/radtown/americium-ionization-smoke-detectors), and [the APXS spectrometer on Curiosity](https://pds.nasa.gov/ds-view/pds/viewContext.jsp?identifier=urn%3Anasa%3Apds%3Acontext%3Ainstrument%3Aapxs.msl). |
| Es, Md, No | [The bond length of einsteinium](https://newscenter.lbl.gov/2021/02/03/discoveries-at-the-edge-of-the-periodic-table-first-ever-measurements-of-einsteinium/), [the reduction potential of mendelevium](https://pubmed.ncbi.nlm.nih.gov/24116851/), and [the ionization potential of nobelium](https://pubmed.ncbi.nlm.nih.gov/30004781/). |
| Rf, Sg, Bh, Hs | [Single-atom chemistry of rutherfordium](https://rdreview.jaea.go.jp/tayu/ACT05E/07/0702.htm), [the carbonyl complex of seaborgium](https://pubmed.ncbi.nlm.nih.gov/25237098/), [the characterization of bohrium](https://pubmed.ncbi.nlm.nih.gov/10993071/), and [chemistry experiments on hassium](https://www.nature.com/articles/418815a). |
| Nh, Fl, Mc | [Adsorption of nihonium and moscovium on silica](https://pubmed.ncbi.nlm.nih.gov/39391836/) and [the reactivity of flerovium on gold](https://pubmed.ncbi.nlm.nih.gov/36092655/). |
| Lv, Ts, Og | [Research on element 116](https://newscenter.lbl.gov/2024/07/23/a-new-way-to-make-element-116-opens-the-door-to-heavier-atoms/), [the discovery of element 117](https://pubmed.ncbi.nlm.nih.gov/20481935/), and [the predicted electron structure of oganesson](https://msutoday.msu.edu/news/2018/02/oganesson-noble-but-not-a-gas). |

### Lab experiments

Each of the 57 experiments cites one of these pages.

| Source | Experiments | Pages |
| --- | --- | --- |
| OpenStax | 13 | [hydrogen](https://openstax.org/books/chemistry-2e/pages/18-5-occurrence-preparation-and-compounds-of-hydrogen), [oxygen](https://openstax.org/books/chemistry-2e/pages/18-9-occurrence-preparation-and-compounds-of-oxygen), [nitrogen](https://openstax.org/books/chemistry/pages/18-7-occurrence-preparation-and-properties-of-nitrogen), [noble gases](https://openstax.org/books/chemistry-2e/pages/18-12-occurrence-preparation-and-properties-of-the-noble-gases), [fuel cells](https://openstax.org/books/chemistry-2e/pages/17-5-batteries-and-fuel-cells), [catalysis](https://openstax.org/books/chemistry-atoms-first-2e/pages/17-7-catalysis), [equilibrium](https://openstax.org/books/chemistry-atoms-first/pages/13-3-shifting-equilibria-le-chateliers-principle) |
| Chemguide | 24 | [period 3](https://www.chemguide.co.uk/inorganic/period3/elementsreact.html), [group 1](https://www.chemguide.co.uk/inorganic/group1/reacto2.html), [group 2](https://www.chemguide.co.uk/inorganic/group2/reacto2.html), [burning in air](https://www.chemguide.co.uk/14to16/air/burning.html), [copper](https://www.chemguide.co.uk/igcse/homeschooling/extras2010/chapter7extras.html), [iron as a catalyst](https://www.chemguide.co.uk/inorganic/transition/iron.html) |
| WebElements | 7 | [zinc](https://www.webelements.com/zinc/chemistry.html), [iron](https://www.webelements.com/iron/chemistry.html), [gold](https://www.webelements.com/gold/chemistry.html), [silver](https://www.webelements.com/silver/chemistry.html), [platinum](https://www.webelements.com/platinum/chemistry.html) |
| RSC Education | 3 | [iron and sulfur](https://edu.rsc.org/representing-chemical-reactions/iron-and-sulfur-reaction/713.article), [zinc and sulfur](https://edu.rsc.org/properties-of-elements-and-compounds/the-reaction-between-zinc-powder-and-sulfur/714.article), [anodising aluminium](https://edu.rsc.org/experiments/anodising-aluminium/1918.article) |
| LibreTexts | 3 | [bronze, brass, and steel](https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_%28CK-12%29/08%3A_Ionic_and_Metallic_Bonding/8.12%3A_Alloys) |
| worldstainless | 3 | [stainless steel](https://worldstainless.org/wp-content/uploads/2025/02/What_is_Stainless_Steel_EN.pdf#page=2) |
| World Gold Council | 4 | [gold alloys](https://www.gold.org/about-gold/about-gold-jewellery) |

These organizations did not take part in Atomipedia and have not reviewed it. If you find a mistake, please [open an issue](https://github.com/xhmrnz/atomipedia/issues).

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
