function escapeCsvValue(value) {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

export function sanitizeFilename(name, fallback = "student-result") {
  const cleaned = String(name ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || fallback;
}

export function formatResultAsCsv(studentName, semester, result) {
  const header = ["Student", "Semester", "Subject", "Marks", "Max Marks", "Credits", "Percentage", "Grade", "Grade Point", "Status"];
  const rows = result.subjects.map((subject) => [
    studentName || "Unnamed Student",
    semester || "N/A",
    subject.name,
    subject.marks,
    subject.maxMarks,
    subject.credits,
    `${subject.percentage}%`,
    subject.grade,
    subject.gradePoint,
    subject.passed ? "Pass" : "Fail",
  ]);

  const summary = [
    studentName || "Unnamed Student",
    semester || "N/A",
    "TOTAL",
    result.totalMarks,
    result.totalMaxMarks,
    result.totalCredits,
    `${result.percentage}%`,
    result.grade,
    `SGPA ${result.sgpa}`,
    result.division,
  ];

  return [header, ...rows, summary]
    .map((row) => row.map(escapeCsvValue).join(","))
    .join("\n");
}

export function formatResultAsText(studentName, semester, result) {
  const lines = [
    "=== STUDENT RESULT SUMMARY ===",
    `Student : ${studentName || "Unnamed Student"}`,
    `Semester: ${semester || "N/A"}`,
    "",
    "Subject Breakdown:",
    ...result.subjects.map(
      (s) => `  - ${s.name}: ${s.marks}/${s.maxMarks} (${s.percentage}%) | Grade ${s.grade} | Credits ${s.credits} | ${s.passed ? "PASS" : "FAIL"}`
    ),
    "",
    `Total Marks : ${result.totalMarks} / ${result.totalMaxMarks}`,
    `Percentage  : ${result.percentage}%`,
    `SGPA        : ${result.sgpa} / 10`,
    `Grade       : ${result.grade} (${result.label})`,
    `Division    : ${result.division}`,
  ];
  return lines.join("\n");
}

export function triggerDownload(content, filename, mimeType = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
