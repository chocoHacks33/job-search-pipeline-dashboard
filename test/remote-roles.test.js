import test from "node:test";
import assert from "node:assert/strict";
import { remoteRoles } from "../lib/dashboard.js";

test("Count active remote opportunities", () => {
  assert.equal(remoteRoles([]), "Active remote roles · 0");
  assert.equal(remoteRoles([
    { location: "Remote · APAC" }, { location: "London · remote" },
    { location: "Hybrid" }, { location: "Remote", status: "rejected" }
  ]), "Active remote roles · 2");
});
