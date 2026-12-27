import test from "node:test";
import assert from "node:assert/strict";
import { employerMix } from "../lib/dashboard.js";

test("Report employer diversity across active roles", () => {
  assert.equal(employerMix([]), "Distinct employers · 0 across 0 active roles");
  assert.equal(employerMix([
    { company: " Alpha " }, { company: "alpha" }, { company: "Beta", status: "rejected" }
  ]), "Distinct employers · 1 across 2 active roles");
});
