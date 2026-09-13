import { describe, expect, it } from "vitest";

import {
  expectedUsername,
  signSession,
  verifySession,
} from "@/lib/auth";

const TEST_ENV = {
  APP_USER: "maria",
  SESSION_SECRET: "test-secret-for-unit-tests-only-0123456789",
};

function useTestEnv() {
  const saved = {
    APP_USER: process.env.APP_USER,
    SESSION_SECRET: process.env.SESSION_SECRET,
  };
  process.env.APP_USER = TEST_ENV.APP_USER;
  process.env.SESSION_SECRET = TEST_ENV.SESSION_SECRET;
  return () => {
    if (saved.APP_USER === undefined) {
      delete process.env.APP_USER;
    } else {
      process.env.APP_USER = saved.APP_USER;
    }
    if (saved.SESSION_SECRET === undefined) {
      delete process.env.SESSION_SECRET;
    } else {
      process.env.SESSION_SECRET = saved.SESSION_SECRET;
    }
  };
}

describe("session tokens", () => {
  it("round-trips the configured username", async () => {
    const restore = useTestEnv();
    try {
      expect(expectedUsername()).toBe("maria");
      const token = await signSession("maria");
      await expect(verifySession(token)).resolves.toBe("maria");
    } finally {
      restore();
    }
  });

  it("rejects empty, foreign and tampered tokens", async () => {
    const restore = useTestEnv();
    try {
      await expect(verifySession(undefined)).resolves.toBeNull();
      await expect(verifySession("")).resolves.toBeNull();
      await expect(verifySession("not-a-token")).resolves.toBeNull();
      const otherUser = await signSession("intruso");
      await expect(verifySession(otherUser)).resolves.toBeNull();
      const token = await signSession("maria");
      const tampered = token.slice(0, -2) + (token.endsWith("ab") ? "cd" : "ab");
      await expect(verifySession(tampered)).resolves.toBeNull();
    } finally {
      restore();
    }
  });

  it("rejects tokens signed with another secret", async () => {
    const restore = useTestEnv();
    let token = "";
    try {
      token = await signSession("maria");
    } finally {
      restore();
    }
    const restoreAgain = useTestEnv();
    process.env.SESSION_SECRET = "a-completely-different-secret-987654321";
    try {
      await expect(verifySession(token)).resolves.toBeNull();
    } finally {
      restoreAgain();
    }
  });

  it("fails fast with a clear message when env is missing", async () => {
    const savedUser = process.env.APP_USER;
    const savedSecret = process.env.SESSION_SECRET;
    delete process.env.APP_USER;
    delete process.env.SESSION_SECRET;
    try {
      expect(() => expectedUsername()).toThrow("Missing APP_USER");
      await expect(signSession("maria")).rejects.toThrow(
        "Missing SESSION_SECRET",
      );
    } finally {
      if (savedUser !== undefined) {
        process.env.APP_USER = savedUser;
      }
      if (savedSecret !== undefined) {
        process.env.SESSION_SECRET = savedSecret;
      }
    }
  });
});
