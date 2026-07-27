/**
 * Stand-in for the restaurant's booking API.
 *
 * The two functions below mirror the API supplied with the capstone brief:
 * `fetchAPI` returns the times still free on a given date, and `submitAPI`
 * accepts a booking. The generator is seeded with the day of the month so the
 * same date always produces the same list of times — that keeps the UI
 * predictable while developing and makes the unit tests deterministic.
 */

const seededRandom = (seed) => {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;

  return () => (s = (s * a) % m) / m;
};

/**
 * @param {Date} date the day the guest wants to book
 * @returns {string[]} times still available on that day, e.g. ["17:00", "18:30"]
 */
export const fetchAPI = (date) => {
  const result = [];
  const random = seededRandom(date.getDate());

  for (let hour = 17; hour <= 23; hour += 1) {
    if (random() < 0.5) {
      result.push(`${hour}:00`);
    }
    if (random() < 0.5) {
      result.push(`${hour}:30`);
    }
  }

  return result;
};

/**
 * @param {object} formData the completed booking
 * @returns {boolean} true when the restaurant accepted the booking
 */
export const submitAPI = (formData) => Boolean(formData);
