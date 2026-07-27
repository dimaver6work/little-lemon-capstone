import { useReducer, useState } from "react";
import { useNavigate } from "react-router-dom";

import BookingForm from "./BookingForm";
import { submitAPI } from "../api/api";
import { initializeTimes, updateTimes } from "../utils/bookingTimes";

/**
 * Owns the booking state. The list of bookable times lives in a reducer so the
 * form stays a presentational component: it reports the chosen date upwards and
 * receives a fresh list of times back.
 */
const BookingPage = () => {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    undefined,
    initializeTimes
  );
  const [submitError, setSubmitError] = useState("");
  const navigate = useNavigate();

  const handleDateChange = (date) => dispatch({ type: "update", date });

  const submitForm = (formData) => {
    setSubmitError("");

    // The API answers with a boolean; anything falsy keeps the guest on the
    // form with their data intact rather than dropping them on an error page.
    if (submitAPI(formData)) {
      navigate("/booking/confirmed", { state: formData });
      return;
    }

    setSubmitError(
      "We could not save your booking just now. Please try again, or call us on +1 312 555 0134."
    );
  };

  return (
    <section className="booking" aria-labelledby="booking-heading">
      <div className="booking__inner">
        <h1 id="booking-heading">Reserve a table</h1>
        <p className="booking__intro">
          Pick a date and we will show you the times still free that evening.
          Bookings are held for 15 minutes after the reserved time.
        </p>

        {submitError && (
          <p className="form__submit-error" role="alert">
            {submitError}
          </p>
        )}

        <BookingForm
          availableTimes={availableTimes}
          onDateChange={handleDateChange}
          onSubmit={submitForm}
        />
      </div>
    </section>
  );
};

export default BookingPage;
