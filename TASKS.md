# Architecture
```
src/
  app/            page.tsx (landing), world/, assumptions/, validate/, api/world-smith/
  components/     scene/ controls/ timeline/ readouts/ ui/
  lib/sim/        schema.ts derive.ts orbit.ts climate.ts optics.ts solar.ts (+ tests)
  lib/share/      encode.ts
  lib/ai/         prompt.ts fallback.ts
  shaders/        sky.frag transition.frag
  store/          world.ts
  data/           eras.ts planets.ts sources.ts
```
Flow: era | slider | AI | link -> Zod-validated WorldState -> derive() -> scene, readouts, explanation.

## WorldState (define with Zod, infer the types)
version; preset?; star {tempK, luminosity, distanceAU, companion?}; planet {gravity, radius, dayHours, tiltDeg, seasonDeg, albedo}; atmosphere {pressureBar, mix{n2,o2,co2,h2,ch4}, dustTau, hazeTau}; surface {ocean, ice, vegetation, rockColor}; viewer {latDeg, localHour, headingDeg, exposure}; seed.
pressureBar 0 means no atmosphere. Greenhouse depth is derived, never stored.

## Physics
- Starlight: S = 1361 * L / d^2, summed over stars.
- T_eq = [S(1-A)/(4 sigma)]^0.25 ; T_s = T_eq * (1 + 0.75 tau)^0.25
- tau (calibrated teaching rule, estimated) = 135*(pCO2_bar/92)^0.75 + 0.83*hasOcean*(P/1.013)^0.75
  Tests: Earth about 288 K, Mars about 214 K, Venus about 724 K, within 3% of the observed 737 K (albedo 0.30, 0.25, 0.76).
  hasOcean is true when surface.ocean > 0 and water could be liquid.
- Earth eras: anchor temp + (T_s(edited) - T_s(preset)), so presets stay faithful.
- Rayleigh: tau(l) = 0.097*(550/l)^4 * (P/1.013) * (g_earth/g) * (M_air/M) * (sigma_gas/sigma_air)
- Declination: asin(sin tilt * sin Ls). Elevation: sin h = sin lat sin dec + cos lat cos dec cos H
- Young Sun: L = 1/(1 + 0.4 t/4.57), t in Gyr ago
- Solar: G = S cos z T + 0.5 w S cos z (1-T), T = exp(-tau_total m); E = 0.20 * 0.80 * integral(G dt)
- Sky shader: Planck star spectrum, 8 wavelength bands, single scattering 16 view / 8 light steps, Rayleigh + Henyey-Greenstein dust with per-colour absorption.
- Visibility: V = 3.912 / (tau_aerosol / scale height)

Limits (show on assumptions page): no weather, circulation, carbon cycle or ice feedback.
