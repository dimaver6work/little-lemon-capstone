import { Link, useLocation } from "react-router-dom";

/**
 * Shown after a successful booking. The details arrive through router state;
 * if somebody opens the URL directly there is nothing to confirm, so the page
 * says so instead of rendering an empty summary.
 */
const ConfirmedBooking = () => {
  const { state } = useLocation();

  if (!state) {
    return (
      <section className="confirmation" aria-labelledby="confirmation-heading">
        <div className="confirmation__inner">
          <h1 id="confirmation-heading">No booking to show</h1>
          <p>
            This page shows the details of a booking you have just made. Start
            from the reservation form to book a table.
          </p>
          <Link className="button button--primary" to="/booking">
            Reserve a table
          </Link>
        </div>
      </section>
    );
  }

  const { date, time, guests, occasion, name, email } = state;

  return (
    <section className="confirmation" aria-labelledby="confirmation-heading">
      <div className="confirmation__inner">
        <p className="confirmation__badge" aria-hidden="true">✓</p>

        <h1 id="confirmation-heading">Your table is booked</h1>
        <p>
          Thank you, {name}. We have sent the confirmation to {email} — show it
          at the door when you arrive.
        </p>

        <dl className="confirmation__summary">
          <div>
            <dt>Date</dt>
            <dd>{date}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{time}</dd>
          </div>
          <div>
            <dt>Guests</dt>
            <dd>{guests}</dd>
          </div>
          <div>
            <dt>Occasion</dt>
            <dd>{occasion}</dd>
          </div>
        </dl>

        <Link className="button button--primary" to="/">
          Back to the menu
        </Link>
      </div>
    </section>
  );
};

export default ConfirmedBooking;
