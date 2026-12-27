import type { WorldState } from "./schema";

const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const clamp = (v: number) => Math.min(1, Math.max(-1, v));

/** Latitude where the star is overhead at noon, degrees. */
export function declination({ planet }: WorldState): number {
  return deg(Math.asin(Math.sin(rad(planet.tiltDeg)) * Math.sin(rad(planet.seasonDeg))));
}

/** Elevation above the horizon and azimuth clockwise from north, degrees. */
export function sunPosition(world: WorldState): { elevationDeg: number; azimuthDeg: number } {
  const lat = rad(world.viewer.latDeg);
  const dec = rad(declination(world));
  const hourAngle = rad((world.viewer.localHour - 12) * 15);

  const sinElevation =
    Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(hourAngle);
  const east = -Math.cos(dec) * Math.sin(hourAngle);
  const north =
    Math.sin(dec) * Math.cos(lat) - Math.cos(dec) * Math.sin(lat) * Math.cos(hourAngle);

  return {
    elevationDeg: deg(Math.asin(clamp(sinElevation))),
    azimuthDeg: (deg(Math.atan2(east, north)) + 360) % 360,
  };
}

/** Hours of daylight per local day, from 0 (polar night) to the full day (polar day). */
export function daylightHours(world: WorldState): number {
  const x = -Math.tan(rad(world.viewer.latDeg)) * Math.tan(rad(declination(world)));
  return (Math.acos(clamp(x)) / Math.PI) * world.planet.dayHours;
}
