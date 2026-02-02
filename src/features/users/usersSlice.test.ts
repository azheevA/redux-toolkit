import { describe, it, expect } from "vitest";
import usersReducer, { clearUsers, fetchUsers } from "./usersSlice";

describe("usersSlice", () => {
  const initialState = {
    users: [],
    loading: false,
    error: null,
  };

  it("should handle initial state", () => {
    expect(usersReducer(undefined, { type: "unknown" })).toEqual(initialState);
  });

  it("should handle clearUsers", () => {
    const dirtyState = {
      users: [{ id: 1, name: "Test", email: "test@test.com" }],
      loading: false,
      error: "error",
    };
    expect(usersReducer(dirtyState, clearUsers())).toEqual(initialState);
  });

  it("should handle fetchUsers.pending", () => {
    const action = { type: fetchUsers.pending.type };
    const state = usersReducer(initialState, action);
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it("should handle fetchUsers.fulfilled", () => {
    const mockUsers = [{ id: 1, name: "Vite User", email: "vite@test.com" }];
    const action = { type: fetchUsers.fulfilled.type, payload: mockUsers };
    const state = usersReducer(initialState, action);
    expect(state.loading).toBe(false);
    expect(state.users).toEqual(mockUsers);
  });
});
