import { fetchAPI } from "../api/api";

/**
 * Reducer that keeps the list of bookable times in sync with the chosen date.
 *
 * The state is a plain array of time strings. `initializeTimes` seeds it with
 * today's availability so the form is usable before the guest touches the date
 * field; every later change of date dispatches an `update` action.
 */

export const initializeTimes = () => fetchAPI(new Date());

export const updateTimes = (state, action) => {
  switch (action.type) {
    case "update": {
      const date = new Date(action.date);

      // An unparsable date would make fetchAPI return NaN-seeded nonsense,
      // so the previous list is kept until the guest picks a real day.
      if (Number.isNaN(date.getTime())) {
        return state;
      }

      return fetchAPI(date);
    }
    default:
      return state;
  }
};
