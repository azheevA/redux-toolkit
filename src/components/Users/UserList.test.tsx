import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { describe, it, expect, vi, beforeEach } from "vitest";
import usersReducer from "../../features/users/usersSlice";
import { UserList } from "./UserList";

const renderWithRedux = (
  component: React.ReactElement,
  { preloadedState = {} } = {},
) => {
  const store = configureStore({
    reducer: { users: usersReducer },
    preloadedState,
  });
  return render(<Provider store={store}>{component}</Provider>);
};

describe("UserList Component", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  it("shows loading state initially", async () => {
    vi.mocked(fetch).mockReturnValue(new Promise(() => {}));

    renderWithRedux(<UserList />);

    expect(screen.getByText(/Loading.../i)).toBeDefined();
  });

  it("renders users list after successful fetch", async () => {
    const mockUsers = [{ id: 1, name: "John Doe", email: "john@example.com" }];

    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => mockUsers,
    } as Response);

    renderWithRedux(<UserList />);
    const userElement = await screen.findByText("John Doe");
    expect(userElement).toBeDefined();
  });

  it("shows error message on failure", async () => {
    // Мокаем ошибку сети
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    renderWithRedux(<UserList />);
    const errorMsg = await screen.findByText(/Failed to fetch users/i);
    expect(errorMsg).toBeDefined();
  });
});
