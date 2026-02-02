import { describe, it, expect } from "vitest";
import counterReducer, {
  increment,
  decrement,
  incrementByAmount,
} from "./counterSlice";
describe("counter slice", () => {
  const state = { value: 0 };
  it("should handle initial state", () => {
    expect(counterReducer(undefined, { type: "unknown" })).toEqual({
      value: 0,
    });
  });
  it("should handle increment", () => {
    const actual = counterReducer(state, increment());
    expect(actual.value).toBe(1);
  });
  it("should handle decrement", () => {
    const actual = counterReducer(state, decrement());
    expect(actual.value).toBe(-1);
  });
  it("should handle incrementByAmount", () => {
    const actual = counterReducer(state, incrementByAmount(5));
    expect(actual.value).toBe(5);
  });
});
