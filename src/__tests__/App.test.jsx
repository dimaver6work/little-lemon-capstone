import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import App from "../App";

const renderAt = (route) =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>
  );

describe("App", () => {
  test("shows the restaurant on the home page", () => {
    renderAt("/");

    expect(screen.getByRole("heading", { level: 1, name: /little lemon/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /this week's specials/i })).toBeInTheDocument();
  });

  test("renders the booking form on /booking", () => {
    renderAt("/booking");

    expect(screen.getByRole("heading", { level: 1, name: /reserve a table/i })).toBeInTheDocument();
    expect(screen.getByRole("form", { name: /reserve a table/i })).toBeInTheDocument();
  });

  test("says so when a booking confirmation is opened without a booking", () => {
    renderAt("/booking/confirmed");

    expect(screen.getByRole("heading", { level: 1, name: /no booking to show/i })).toBeInTheDocument();
  });

  test("shows a not found page for an unknown route", () => {
    renderAt("/does-not-exist");

    expect(screen.getByRole("heading", { level: 1, name: /could not find that page/i })).toBeInTheDocument();
  });
});
