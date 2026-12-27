import test from "node:test";
import assert from "node:assert/strict";
import { scheduleOverlap } from "../lib/dashboard.js";

test("Flag days with multiple next steps", () => {
  const task = { nextStepAt: "2026-12-01" };
  assert.equal(scheduleOverlap([task, {}, { ...task, status: "rejected" }]), "No shared next-step dates");
  assert.equal(scheduleOverlap([task, task, task]), "Multiple next steps on 2026-12-01");
});
