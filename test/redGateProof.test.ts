import { expect, test } from "vitest";

test("deliberately failing check", () => {
  expect(1).toBe(2);
});
