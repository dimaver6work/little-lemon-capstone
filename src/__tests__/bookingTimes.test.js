import { describe, expect, test } from "vitest";

import { fetchAPI } from "../api/api";
import { initializeTimes, updateTimes } from "../utils/bookingTimes";

describe("fetchAPI", () => {
  test("returns the same times every time it is asked about the same date", () => {
    const date = new Date(2026, 7, 14);

    expect(fetchAPI(date)).toEqual([
      "17:00",
      "17:30",
      "18:30",
      "19:30",
      "20:00",
      "21:30",
      "22:00",
    ]);
  });

  test("returns a different set of times for a different date", () => {
    expect(fetchAPI(new Date(2026, 7, 1))).toEqual([
      "17:00",
      "17:30",
      "18:00",
      "20:00",
      "21:00",
      "23:30",
    ]);
  });
});

describe("initializeTimes", () => {
  test("seeds the form with today's availability", () => {
    const times = initializeTimes();

    expect(Array.isArray(times)).toBe(true);
    expect(times).toEqual(fetchAPI(new Date()));
    times.forEach((time) => expect(time).toMatch(/^\d{1,2}:\d{2}$/));
  });
});

describe("updateTimes", () => {
  test("returns the times available on the date it is given", () => {
    const result = updateTimes([], { type: "update", date: "2026-08-14" });

    expect(result).toEqual(fetchAPI(new Date("2026-08-14")));
  });

  test("keeps the current times when the date cannot be read", () => {
    const state = ["17:00", "18:00"];

    expect(updateTimes(state, { type: "update", date: "not-a-date" })).toBe(state);
  });

  test("keeps the current times for an unknown action", () => {
    const state = ["19:00"];

    expect(updateTimes(state, { type: "something-else" })).toBe(state);
  });
});
