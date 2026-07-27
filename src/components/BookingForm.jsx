import { useMemo, useState } from "react";

const OCCASIONS = ["Birthday", "Anniversary", "Engagement", "No occasion"];
const MIN_GUESTS = 1;
const MAX_GUESTS = 10;

/** Today in the yyyy-mm-dd shape a date input expects, in local time. */
const today = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60 * 1000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
};

/**
 * Returns a message for every field that is not yet acceptable. An empty object
 * means the form can be submitted.
 */
export const validate = ({ date, time, guests, name, email }) => {
  const errors = {};

  if (!date) {
    errors.date = "Choose the day you would like to book.";
  } else if (date < today()) {
    errors.date = "That date has already passed. Please choose today or later.";
  }

  if (!time) {
    errors.time = "Choose one of the available times.";
  }

  const guestCount = Number(guests);
  if (guests === "" || Number.isNaN(guestCount)) {
    errors.guests = "Tell us how many people are coming.";
  } else if (guestCount < MIN_GUESTS || guestCount > MAX_GUESTS) {
    errors.guests = `We can seat between ${MIN_GUESTS} and ${MAX_GUESTS} guests per booking.`;
  }

  if (!name.trim()) {
    errors.name = "We need a name for the table.";
  } else if (name.trim().length < 2) {
    errors.name = "Please enter at least two characters.";
  }

  if (!email.trim()) {
    errors.email = "We send the confirmation by email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
    errors.email = "That email address does not look right.";
  }

  return errors;
};

const BookingForm = ({ availableTimes, onDateChange, onSubmit }) => {
  const [values, setValues] = useState({
    date: "",
    time: "",
    guests: "2",
    occasion: OCCASIONS[0],
    name: "",
    email: "",
  });
  const [touched, setTouched] = useState({});

  const errors = useMemo(() => validate(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  const showError = (field) => (touched[field] ? errors[field] : undefined);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));

    // A new date means a new set of times, and the previously chosen time may
    // no longer be on offer — so it is cleared rather than silently kept.
    if (name === "date") {
      onDateChange(value);
      setValues((current) => ({ ...current, time: "" }));
    }
  };

  const handleBlur = (event) =>
    setTouched((current) => ({ ...current, [event.target.name]: true }));

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isValid) {
      setTouched({ date: true, time: true, guests: true, name: true, email: true });
      return;
    }

    onSubmit(values);
  };

  const field = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": showError(name) ? "true" : "false",
    "aria-describedby": showError(name) ? `${name}-error` : undefined,
  });

  return (
    <form className="form" onSubmit={handleSubmit} aria-label="Reserve a table" noValidate>
      <div className="form__field">
        <label htmlFor="date">Date</label>
        <input type="date" min={today()} required {...field("date")} />
        {showError("date") && (
          <p className="form__error" id="date-error" role="alert">
            {showError("date")}
          </p>
        )}
      </div>

      <div className="form__field">
        <label htmlFor="time">Time</label>
        <select required disabled={availableTimes.length === 0} {...field("time")}>
          <option value="">
            {availableTimes.length === 0
              ? "No times left on this date"
              : "Choose a time"}
          </option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {availableTimes.length === 0 && (
          <p className="form__hint" role="status">
            Every table is taken that evening. Try another date, or call us on
            +1 312 555 0134.
          </p>
        )}
        {showError("time") && (
          <p className="form__error" id="time-error" role="alert">
            {showError("time")}
          </p>
        )}
      </div>

      <div className="form__field">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          min={MIN_GUESTS}
          max={MAX_GUESTS}
          step="1"
          required
          {...field("guests")}
        />
        {showError("guests") && (
          <p className="form__error" id="guests-error" role="alert">
            {showError("guests")}
          </p>
        )}
      </div>

      <div className="form__field">
        <label htmlFor="occasion">Occasion</label>
        <select {...field("occasion")}>
          {OCCASIONS.map((occasion) => (
            <option key={occasion} value={occasion}>
              {occasion}
            </option>
          ))}
        </select>
      </div>

      <div className="form__field">
        <label htmlFor="name">Name</label>
        <input type="text" autoComplete="name" required {...field("name")} />
        {showError("name") && (
          <p className="form__error" id="name-error" role="alert">
            {showError("name")}
          </p>
        )}
      </div>

      <div className="form__field">
        <label htmlFor="email">Email</label>
        <input type="email" autoComplete="email" required {...field("email")} />
        {showError("email") && (
          <p className="form__error" id="email-error" role="alert">
            {showError("email")}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="button button--primary form__submit"
        disabled={!isValid}
        aria-label="Make your reservation"
      >
        Make your reservation
      </button>
    </form>
  );
};

export default BookingForm;
