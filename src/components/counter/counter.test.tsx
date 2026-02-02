import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import { Provider } from "react-redux";
import Counter from "./counter";
import counterReducer from "../../features/counter/counterSlice";
import { configureStore } from "@reduxjs/toolkit";
import { describe, it, expect } from "vitest";

const renderWithRedux = (
  component: React.ReactElement,
  { preloadedState = { counter: { value: 0 } } } = {},
) => {
  const store = configureStore({
    reducer: { counter: counterReducer },
    preloadedState,
  });

  return render(<Provider store={store}>{component}</Provider>);
};

describe("Counter Component", () => {
  it("renders with initial state", () => {
    renderWithRedux(<Counter />);
    expect(screen.getByText(/Счетчик: 0/i)).toBeDefined();
  });

  it("increments value on button click", () => {
    renderWithRedux(<Counter />);
    const incrementBtn = screen.getByText("+1");

    fireEvent.click(incrementBtn);

    expect(screen.getByText(/Счетчик: 1/i)).toBeDefined();
  });

  it("handles custom amount increment", () => {
    renderWithRedux(<Counter />, {
      preloadedState: { counter: { value: 10 } },
    });
    const plusFiveBtn = screen.getByText("+5");

    fireEvent.click(plusFiveBtn);

    expect(screen.getByText(/Счетчик: 15/i)).toBeDefined();
  });
});
