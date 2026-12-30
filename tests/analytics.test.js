import assert from "node:assert/strict";
import test from "node:test";
import { analyzeSubjects, buildGradeDistribution, computeMedian } from "../src/analytics.js";

test("computeMedian handles even and odd arrays", () => {
  assert.equal(computeMedian([90, 50, 70]), 70);
  assert.equal(computeMedian([90, 50, 70, 80]), 75);
  assert.equal(computeMedian([]), 0);
});

test("buildGradeDistribution counts each grade bucket", () => {
  const dist = buildGradeDistribution([{ grade: "O" }, { grade: "A+" }, { grade: "O" }, { grade: "F" }]);
  assert.equal(dist.O, 2);
  assert.equal(dist["A+"], 1);
  assert.equal(dist.F, 1);
  assert.equal(dist.B, 0);
});

test("analyzeSubjects returns average, median, highest, and lowest", () => {
  const stats = analyzeSubjects([
    { name: "Math", percentage: 90, grade: "O", passed: true },
    { name: "Web", percentage: 70, grade: "A", passed: true },
    { name: "Chem", percentage: 50, grade: "B", passed: true },
  ]);
  assert.equal(stats.average, 70);
  assert.equal(stats.median, 70);
  assert.equal(stats.highest.name, "Math");
  assert.equal(stats.lowest.name, "Chem");
  assert.equal(stats.passedCount, 3);
  assert.equal(stats.failedCount, 0);
});
