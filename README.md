# Little Lemon — table booking

Front-End Developer Capstone project: a React web app for the Little Lemon
restaurant in Chicago, built around a working table-reservation flow.

## Running the project

Requires Node 18 or newer.

```bash
git clone <this-repository>
cd little-lemon
npm install
npm start          # http://localhost:3000
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm start` / `npm run dev` | Starts the development server on port 3000 |
| `npm test` | Runs the unit test suite once |
| `npm run test:watch` | Runs the tests in watch mode |
| `npm run build` | Produces a production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## What the app does

- **Home** — hero, this week's specials, guest testimonials and the story of
  the restaurant.
- **`/booking`** — the reservation form. Choosing a date asks the API which
  times are still free that evening and re-renders the list of times.
- **`/booking/confirmed`** — the confirmation, with a summary of the booking.

## The booking flow

The list of bookable times lives in a `useReducer` in `BookingPage`:

- `initializeTimes()` seeds the state with today's availability, so the form is
  usable before the guest touches the date field.
- `updateTimes(state, action)` handles the `update` action by asking
  `fetchAPI` for the times free on the chosen date. An unreadable date leaves
  the previous list untouched instead of returning nonsense.

`BookingForm` is a controlled, presentational component: it reports a new date
upwards and receives the times back as a prop, which keeps the reducer logic
testable on its own.

`src/api/api.js` stands in for the restaurant's real API. It reproduces the
algorithm supplied with the brief — a generator seeded with the day of the
month — so a given date always returns the same times and the tests stay
deterministic.

## Validation and edge cases

| Case | Behaviour |
| --- | --- |
| Empty required field | Message appears once the field has been visited, submit stays disabled |
| Date in the past | `min` on the input plus an explicit message; the past date is rejected |
| No times left on a date | The time select is disabled and the form explains that the evening is full, with the phone number |
| Party outside 1–10 | Message naming the accepted range |
| Malformed email | Message; the address is checked with a pattern, not just `required` |
| Date changed after a time was picked | The chosen time is cleared, because it may not exist on the new date |
| API refuses the booking | The guest stays on the form with their data intact and sees an error with a fallback phone number |
| `/booking/confirmed` opened directly | Explains there is no booking to show and links back to the form |
| Unknown route | Dedicated not-found page |

## Accessibility

- Semantic landmarks throughout: `header`, `nav`, `main`, `section`, `footer`,
  `article`, `figure`.
- A skip link to the main content, visible on keyboard focus.
- Every form control has a `<label>`; errors are tied to their input with
  `aria-describedby` and announced with `role="alert"`.
- Invalid controls carry `aria-invalid`.
- The mobile navigation toggle reports its state with `aria-expanded` and
  `aria-controls`.
- Every image has descriptive alternative text; decorative marks are hidden
  with `aria-hidden`.
- Star ratings are duplicated as text for screen readers.
- A visible focus ring is preserved on every interactive element.

## Tests

22 tests across three files, run with Vitest and React Testing Library:

- `src/__tests__/bookingTimes.test.js` — the API returns the same times for the
  same date, `initializeTimes` seeds today's availability, `updateTimes`
  responds to the `update` action and ignores unknown actions and bad dates.
- `src/__tests__/BookingForm.test.jsx` — every field renders, the submit button
  stays disabled until the form is valid, each validation rule produces its
  message, a full booking is passed upwards, and the sold-out state is shown.
- `src/__tests__/App.test.jsx` — routing between the home page, the form, the
  confirmation and the not-found page.

```bash
npm test
```

## Project structure

```
src/
  api/api.js                 booking API stand-in (fetchAPI, submitAPI)
  components/                Header, Hero, Specials, Testimonials, About,
                             Footer, BookingPage, BookingForm,
                             ConfirmedBooking, NotFound, Logo, SpecialCard
  utils/bookingTimes.js      initializeTimes and the updateTimes reducer
  styles/index.css           design tokens and all styling
  images/                    photography used across the site
  __tests__/                 unit tests
```

## Design

Colours and type come from the Little Lemon style guide: Markazi Text for
headings, Karla for body copy, and the palette `#495E57`, `#F4CE14`, `#EE9972`,
`#FBDABB`, `#EDEFEE`, `#333333`, exposed as CSS custom properties in
`src/styles/index.css`. The layout is responsive at 900px and 640px, where the
navigation collapses behind a toggle and the card grids fold to a single
column.
