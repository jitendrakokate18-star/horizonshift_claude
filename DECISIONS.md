# Product requirements (solo, v1.1)
Source: hackathon PS-03 "Horizon Shift". Judges should feel awe, curiosity and a slight newness.
Core idea: one world is a set of numbers. Time travel and planet design are two ways to edit them.

## Must have
- Timeline: 250 Ma, 65 Ma, 10,000 BCE, present, 2100 (SSP1-2.6 / 2-4.5 / 5-8.5). Backward and forward.
- Time transition (2D shader first).
- Environment shows temperature, sea level, vegetation, ice, geology, atmosphere, wildlife, humans.
- Sky controls: atmosphere on/off, pressure, composition, density, dust/haze, star type and colour, surface, latitude, axial tilt, day length, time of day, viewing conditions.
- Celestial mechanics: tilt/latitude sun path and binary suns.
- Plain text to parameters, with an explanation using the exact values.
- Share link that restores the world. PNG sky card with printed parameters.
- Earth and Mars presets with sources. Solar yield readout with formula and assumptions.
- Assumptions page. Short demo script.

## Later, in this order
Validation page, moon and eclipse, 3D landscape and 3D wormhole, rings, Titan and Venus, audio.
3D is secondary, not dropped: the scene sits behind one `<Scene>` component so 2D can be swapped for 3D.

## Cut
Accounts, database, VR, real paleo-maps, climate modelling.

## Era anchors (ALL unverified until cited in src/data/eras.ts)
| Era | Temp C | CO2 ppm | Sea m | Ice | Life / humans | Day h |
|---|---|---|---|---|---|---|
| 250 Ma | 27 | 2000 | 0 | none | barren recovery, Lystrosaurus, Siberian volcanism | 22.8 |
| 65 Ma | 23 | 700 | +70 | none | ferns, small mammals, birds, Deccan volcanism | 23.5 |
| 10,000 BCE | 11.5 | 250 | -60 | large north | tundra, mammoths, foragers | 24 |
| 2026 | 15.3 | 428 | 0 | Greenland, Antarctica | cities | 24 |
| 2100 SSP2-4.5 | 16.6 | 600 | +0.6 | reduced | shifted biomes | 24 |

Notes: 65 Ma is after the asteroid (about 66 Ma), so no non-avian dinosaurs. 10,000 BCE falls in the Younger Dryas.
