import { equilibriumTemp, greenhouseDepth, starlight, surfaceTemp } from "./climate";
import { daylightHours, declination, sunPosition } from "./orbit";
import type { WorldState } from "./schema";

/** The only route from stored inputs to shown values. Pure: same world, same result. */
export function derive(world: WorldState) {
  const flux = starlight(world);
  const equilibriumK = equilibriumTemp(flux, world.planet.albedo);
  const greenhouse = greenhouseDepth(world, equilibriumK);

  return {
    starlightWm2: flux,
    equilibriumK,
    greenhouse,
    surfaceK: surfaceTemp(equilibriumK, greenhouse),
    declinationDeg: declination(world),
    sun: sunPosition(world),
    daylightHours: daylightHours(world),
  };
}
