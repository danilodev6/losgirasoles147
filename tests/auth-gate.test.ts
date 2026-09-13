import { describe, expect, it, vi } from "vitest";

// next/headers has no request scope under Vitest: an empty cookie store
// simulates a visitor without a session.
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => undefined,
    set: () => {},
    delete: () => {},
  }),
}));

vi.mock("next/cache", () => ({ revalidatePath: () => {} }));

import { createReservationAction } from "@/server/reservation-actions";
import { deleteExpenseAction } from "@/server/expense-actions";

describe("authenticated entry points", () => {
  it("redirects to login instead of touching data without a session", async () => {
    await expect(
      createReservationAction({
        guestName: "Nadie",
        phone: "0",
        checkIn: "2026-09-12",
        checkOut: "2026-09-13",
      } as never),
    ).rejects.toMatchObject({
      digest: expect.stringContaining("NEXT_REDIRECT"),
    });
    await expect(deleteExpenseAction("any-id")).rejects.toMatchObject({
      digest: expect.stringContaining("NEXT_REDIRECT"),
    });
  });
});
