import test from "node:test";
import assert from "node:assert/strict";
import { lastUpdate } from "../lib/dashboard.js";

test("Date the dashboard from the latest record", () => {
  assert.equal(lastUpdate([]), "No updates recorded");
  assert.equal(lastUpdate([{ updatedAt: "2026-12-01" }, {}, { updatedAt: "2025-12-31" }]), "Updated 2026-12-01");
});
