import { describe, expect, it } from "vitest";
import { hashPassword, comparePassword } from "../src/lib/auth/password";

describe("password hashing", () => {
  it("hashes and compares", async () => {
    const hash = await hashPassword("Password123");
    expect(await comparePassword("Password123", hash)).toBe(true);
  });
});
