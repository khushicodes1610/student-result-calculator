import assert from "node:assert/strict";
import test from "node:test";
import { formatResultAsCsv, formatResultAsText, sanitizeFilename } from "../src/export.js";
import { calculateResult } from "../src/grading.js";

test("sanitizeFilename strips unsafe characters", () => {
  assert.equal(sanitizeFilename("Khushi Gill / Sem 3!"), "khushi-gill-sem-3");
  assert.equal(sanitizeFilename("   "), "student-result");
});

test("formatResultAsCsv generates valid CSV header, rows, and escaped values", () => {
  const result = calculateResult([{ name: "AI, ML & Data", marks: 88, maxMarks: 100, credits: 4 }]);
  const csv = formatResultAsCsv("Khushi", "Sem 3", result);
  assert.ok(csv.startsWith("Student,Semester,Subject,Marks"));
  assert.ok(csv.includes('"AI, ML & Data"'));
  assert.ok(csv.includes("TOTAL"));
});

test("formatResultAsText includes summary metrics", () => {
  const result = calculateResult([{ name: "DBMS", marks: 84, maxMarks: 100, credits: 4 }]);
  const text = formatResultAsText("Khushi", "Sem 3", result);
  assert.ok(text.includes("STUDENT RESULT SUMMARY"));
  assert.ok(text.includes("SGPA        : 9 / 10"));
});
