import type { WorldState } from "./schema";

const SOLAR_CONSTANT = 1361; // W/m^2 at 1 AU: https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html
const SIGMA = 5.670374e-8; // Stefan-Boltzmann: https://physics.nist.gov/cgi-bin/cuu/Value?sigma

/** Light arriving at the top of the atmosphere, W/m^2. */
export function starlight({ star }: WorldState): number {
  // simplification: both stars of a binary sit at the same distance from the planet
  const luminosity = star.luminosity + (star.companion?.luminosity ?? 0);
  return (SOLAR_CONSTANT * luminosity) / star.distanceAU ** 2;
}

/** Temperature of the planet with no greenhouse effect, K. */
export function equilibriumTemp(flux: number, albedo: number): number {
  return ((flux * (1 - albedo)) / (4 * SIGMA)) ** 0.25;
}

/** Infrared depth of the air. Calibrated teaching rule (estimated), not real radiative transfer. */
export function greenhouseDepth({ atmosphere, surface }: WorldState, tEq: number): number {
  const { pressureBar, mix } = atmosphere;
  const co2 = 135 * ((pressureBar * mix.co2) / 92) ** 0.75;
  // water vapour only where an ocean could plausibly stay liquid (estimated limits)
  const hasWater = surface.ocean > 0 && tEq > 200 && tEq < 320;
  const water = hasWater ? 0.83 * (pressureBar / 1.013) ** 0.75 : 0;
  return co2 + water;
}

/** One-layer grey atmosphere, K. */
export function surfaceTemp(tEq: number, depth: number): number {
  return tEq * (1 + 0.75 * depth) ** 0.25;
}
