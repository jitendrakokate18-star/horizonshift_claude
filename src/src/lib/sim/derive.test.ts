import { describe, expect, it } from "vitest";
import { earth, mars } from "../../data/planets";
import { derive } from "./derive";
import type { WorldState } from "./schema";

const at = (viewer: Partial<WorldState["viewer"]>, seasonDeg = 0): WorldState => ({
  ...earth,
  planet: { ...earth.planet, seasonDeg },
  viewer: { ...earth.viewer, ...viewer },
});

describe("temperature", () => {
  it("matches Earth and Mars references", () => {
    expect(Math.abs(derive(earth).surfaceK - 288)).toBeLessThan(2);
    expect(Math.abs(derive(mars).surfaceK - 214)).toBeLessThan(2);
  });

  it("has no greenhouse effect without air", () => {
    const d = derive({ ...earth, atmosphere: { ...earth.atmosphere, pressureBar: 0 } });
    expect(d.surfaceK).toBe(d.equilibriumK);
  });

  it("warms when the air thickens", () => {
    const thick = { ...earth, atmosphere: { ...earth.atmosphere, pressureBar: 3 } };
    expect(derive(thick).surfaceK).toBeGreaterThan(derive(earth).surfaceK);
  });
});

describe("sun position", () => {
  it("is 90 minus latitude at equinox noon, due south", () => {
    const { sun } = derive(at({ latDeg: 19, localHour: 12 }));
    expect(sun.elevationDeg).toBeCloseTo(71);
    expect(sun.azimuthDeg).toBeCloseTo(180);
  });

  it("rises in the east and sets in the west", () => {
    expect(derive(at({ localHour: 6 })).sun.azimuthDeg).toBeCloseTo(90);
    expect(derive(at({ localHour: 18 })).sun.azimuthDeg).toBeCloseTo(270);
  });

  it("handles equinox, polar day and polar night", () => {
    expect(derive(at({ latDeg: 19 })).daylightHours).toBeCloseTo(12);
    expect(derive(at({ latDeg: 80, localHour: 0 }, 90)).sun.elevationDeg).toBeGreaterThan(0);
    expect(derive(at({ latDeg: 80 }, 270)).daylightHours).toBe(0);
  });
});
