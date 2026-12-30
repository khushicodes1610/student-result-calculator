import assert from "node:assert/strict";
import test from "node:test";
import { calculateResult, getDivision, getGradeInfo, validateSubject } from "../src/grading.js";

test("getGradeInfo maps percentages across the 10-point scale", () => {
  assert.equal(getGradeInfo(95).grade, "O");
  assert.equal(getGradeInfo(82).grade, "A+");
  assert.equal(getGradeInfo(71).grade, "A");
  assert.equal(getGradeInfo(63).grade, "B+");
  assert.equal(getGradeInfo(54).grade, "B");
  assert.equal(getGradeInfo(46).grade, "C");
  assert.equal(getGradeInfo(40).grade, "P");
  assert.equal(getGradeInfo(39.9).grade, "F");
});

test("getDivision handles distinction, divisions, and fail states", () => {
  assert.equal(getDivision(82, true), "First Division with Distinction");
  assert.equal(getDivision(65, true), "First Division");
  assert.equal(getDivision(55, true), "Second Division");
  assert.equal(getDivision(42, true), "Pass Division");
  assert.equal(getDivision(82, false), "Fail");
});

test("validateSubject flags invalid entries", () => {
  assert.equal(validateSubject({ name: "", marks: 50, maxMarks: 100, credits: 4 }).length > 0, true);
  assert.equal(validateSubject({ name: "Math", marks: 110, maxMarks: 100, credits: 4 }).length > 0, true);
  assert.equal(validateSubject({ name: "Math", marks: 80, maxMarks: 100, credits: 4 }).length, 0);
});

test("calculateResult computes totals, percentage, and weighted SGPA", () => {
  const result = calculateResult([
    { name: "DSA", marks: 90, maxMarks: 100, credits: 4 },
    { name: "OS", marks: 80, maxMarks: 100, credits: 4 },
  ]);
  assert.equal(result.totalMarks, 170);
  assert.equal(result.totalMaxMarks, 200);
  assert.equal(result.percentage, 85);
  assert.equal(result.sgpa, 9.5);
  assert.equal(result.passed, true);
});

test("calculateResult marks overall fail if any subject fails", () => {
  const result = calculateResult([
    { name: "DSA", marks: 95, maxMarks: 100, credits: 4 },
    { name: "Physics", marks: 30, maxMarks: 100, credits: 3 },
  ]);
  assert.equal(result.passed, false);
  assert.equal(result.failedCount, 1);
  assert.equal(result.grade, "F");
  assert.equal(result.division, "Fail");
});
