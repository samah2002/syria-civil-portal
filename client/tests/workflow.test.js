import { describe, expect, it } from "vitest";
import {
  canTransition,
  makeRequestReference,
  validateUpload,
} from "../src/utils/workflow.js";

describe("request workflow", () => {
  it("allows only valid status transitions", () => {
    expect(canTransition("submitted", "processing")).toBe(true);
    expect(canTransition("processing", "completed")).toBe(true);
    expect(canTransition("completed", "processing")).toBe(false);
    expect(canTransition("rejected", "completed")).toBe(false);
    expect(canTransition("needs_edit", "processing")).toBe(false);
  });
  it("creates a formatted non-guessable reference", () => {
    expect(
      makeRequestReference(
        new Date("2026-08-18T00:00:00Z"),
        "12345678-abcd-4000-8000-123456789abc",
      ),
    ).toBe("REQ-2026-12345678AB");
  });
  it("validates document type and maximum size", () => {
    expect(validateUpload({ type: "application/pdf", size: 1024 }).ok).toBe(
      true,
    );
    expect(validateUpload({ type: "application/zip", size: 1024 }).ok).toBe(
      false,
    );
    expect(
      validateUpload({ type: "image/png", size: 6 * 1024 * 1024 }).ok,
    ).toBe(false);
  });
});
