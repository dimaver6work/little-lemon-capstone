import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import BookingForm, { validate } from "../components/BookingForm";

const times = ["17:00", "18:00", "19:00"];

const renderForm = (props = {}) => {
  const onSubmit = vi.fn();
  const onDateChange = vi.fn();

  render(
    <BookingForm
      availableTimes={times}
      onSubmit={onSubmit}
      onDateChange={onDateChange}
      {...props}
    />
  );

  return { onSubmit, onDateChange };
};

/** A date that is always in the future, in the yyyy-mm-dd shape. */
const futureDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  return date.toISOString().slice(0, 10);
};

describe("BookingForm", () => {
  test("renders every field the guest has to fill in", () => {
    renderForm();

    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /make your reservation/i })
    ).toBeInTheDocument();
  });

  test("offers every time returned by the API", () => {
    renderForm();

    times.forEach((time) =>
      expect(screen.getByRole("option", { name: time })).toBeInTheDocument()
    );
  });

  test("keeps the submit button disabled until the form is valid", async () => {
    const user = userEvent.setup();
    renderForm();

    const submit = screen.getByRole("button", { name: /make your reservation/i });
    expect(submit).toBeDisabled();

    await user.type(screen.getByLabelText(/date/i), futureDate());
    await user.selectOptions(screen.getByLabelText(/time/i), "18:00");
    await user.type(screen.getByLabelText(/name/i), "Elena Moretti");
    await user.type(screen.getByLabelText(/email/i), "elena@example.com");

    expect(submit).toBeEnabled();
  });

  test("explains what is wrong when a field is left empty", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.click(screen.getByLabelText(/name/i));
    await user.tab();

    expect(await screen.findByText(/we need a name for the table/i)).toBeInTheDocument();
  });

  test("rejects an email address that is not an email address", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.type(screen.getByLabelText(/email/i), "elena-at-example");
    await user.tab();

    expect(
      await screen.findByText(/that email address does not look right/i)
    ).toBeInTheDocument();
  });

  test("tells the guest when the restaurant is fully booked", () => {
    renderForm({ availableTimes: [] });

    expect(screen.getByText(/every table is taken that evening/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/time/i)).toBeDisabled();
  });

  test("reports a new date so the times can be reloaded", async () => {
    const user = userEvent.setup();
    const { onDateChange } = renderForm();

    await user.type(screen.getByLabelText(/date/i), futureDate());

    expect(onDateChange).toHaveBeenCalledWith(futureDate());
  });

  test("submits the booking once every field is valid", async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderForm();
    const date = futureDate();

    await user.type(screen.getByLabelText(/date/i), date);
    await user.selectOptions(screen.getByLabelText(/time/i), "19:00");
    await user.clear(screen.getByLabelText(/number of guests/i));
    await user.type(screen.getByLabelText(/number of guests/i), "4");
    await user.selectOptions(screen.getByLabelText(/occasion/i), "Anniversary");
    await user.type(screen.getByLabelText(/name/i), "Elena Moretti");
    await user.type(screen.getByLabelText(/email/i), "elena@example.com");

    await user.click(screen.getByRole("button", { name: /make your reservation/i }));

    expect(onSubmit).toHaveBeenCalledWith({
      date,
      time: "19:00",
      guests: "4",
      occasion: "Anniversary",
      name: "Elena Moretti",
      email: "elena@example.com",
    });
  });
});

describe("validate", () => {
  const valid = {
    date: futureDate(),
    time: "18:00",
    guests: "2",
    name: "Elena",
    email: "elena@example.com",
  };

  test("accepts a complete booking", () => {
    expect(validate(valid)).toEqual({});
  });

  test("refuses a date in the past", () => {
    expect(validate({ ...valid, date: "2000-01-01" }).date).toMatch(/already passed/i);
  });

  test("refuses a party larger than the restaurant seats", () => {
    expect(validate({ ...valid, guests: "11" }).guests).toMatch(/between 1 and 10/i);
  });

  test("refuses a party of zero", () => {
    expect(validate({ ...valid, guests: "0" }).guests).toMatch(/between 1 and 10/i);
  });
});
