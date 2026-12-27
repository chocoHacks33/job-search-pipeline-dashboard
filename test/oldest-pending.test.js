import test from "node:test";
import assert from "node:assert/strict";
import { oldestPending } from "../lib/dashboard.js";

test("Identify the oldest unanswered application", () => {
  const row = { company: "A", appliedAt: "2026-01-02", status: "applied" };
  assert.equal(oldestPending([{ ...row, status: "offer" }]), "No applications awaiting a first response");
  assert.equal(oldestPending([{ ...row, appliedAt: "2026-02-01" }, row]), "Waiting longest · A · 2026-01-02");
});
