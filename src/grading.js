export const PASS_PERCENTAGE = 40;

export const GRADE_BANDS = [
  { min: 90, grade: "O", label: "Outstanding", points: 10 },
  { min: 80, grade: "A+", label: "Excellent", points: 9 },
  { min: 70, grade: "A", label: "Very Good", points: 8 },
  { min: 60, grade: "B+", label: "Good", points: 7 },
  { min: 50, grade: "B", label: "Above Average", points: 6 },
  { min: 45, grade: "C", label: "Average", points: 5 },
  { min: 40, grade: "P", label: "Pass", points: 4 },
  { min: 0, grade: "F", label: "Fail", points: 0 },
];

export function getGradeInfo(percentage) {
  if (typeof percentage !== "number" || Number.isNaN(percentage)) {
    throw new TypeError("Percentage must be a valid number");
  }
  const clamped = Math.max(0, Math.min(100, percentage));
  return GRADE_BANDS.find((band) => clamped >= band.min) ?? GRADE_BANDS[GRADE_BANDS.length - 1];
}

export function getDivision(percentage, allPassed) {
  if (!allPassed || percentage < PASS_PERCENTAGE) return "Fail";
  if (percentage >= 75) return "First Division with Distinction";
  if (percentage >= 60) return "First Division";
  if (percentage >= 50) return "Second Division";
  return "Pass Division";
}

export function validateSubject(subject) {
  const errors = [];
  const name = String(subject?.name ?? "").trim();
  const marks = Number(subject?.marks);
  const maxMarks = Number(subject?.maxMarks ?? 100);
  const credits = Number(subject?.credits ?? 4);

  if (!name) errors.push("Subject name is required.");
  if (!Number.isFinite(maxMarks) || maxMarks <= 0) {
    errors.push("Max marks must be greater than 0.");
  }
  if (!Number.isFinite(marks) || marks < 0) {
    errors.push("Marks must be 0 or higher.");
  } else if (Number.isFinite(maxMarks) && marks > maxMarks) {
    errors.push(`Marks (${marks}) cannot exceed max marks (${maxMarks}).`);
  }
  if (!Number.isFinite(credits) || credits <= 0 || credits > 10) {
    errors.push("Credits must be between 1 and 10.");
  }

  return errors;
}

export function calculateResult(subjects) {
  if (!Array.isArray(subjects) || subjects.length === 0) {
    throw new Error("Add at least one subject to calculate results.");
  }

  const evaluated = subjects.map((subject) => {
    const errors = validateSubject(subject);
    if (errors.length > 0) {
      throw new Error(`${subject?.name || "Subject"}: ${errors[0]}`);
    }

    const name = String(subject.name).trim();
    const marks = Number(subject.marks);
    const maxMarks = Number(subject.maxMarks ?? 100);
    const credits = Number(subject.credits ?? 4);
    const percentage = Number(((marks / maxMarks) * 100).toFixed(2));
    const gradeInfo = getGradeInfo(percentage);
    const passed = percentage >= PASS_PERCENTAGE;

    return {
      name,
      marks,
      maxMarks,
      credits,
      percentage,
      grade: gradeInfo.grade,
      label: gradeInfo.label,
      gradePoint: passed ? gradeInfo.points : 0,
      passed,
    };
  });

  const totalMarks = Number(evaluated.reduce((sum, s) => sum + s.marks, 0).toFixed(2));
  const totalMaxMarks = Number(evaluated.reduce((sum, s) => sum + s.maxMarks, 0).toFixed(2));
  const totalCredits = Number(evaluated.reduce((sum, s) => sum + s.credits, 0).toFixed(2));
  const weightedPoints = evaluated.reduce((sum, s) => sum + s.gradePoint * s.credits, 0);

  const percentage = Number(((totalMarks / totalMaxMarks) * 100).toFixed(2));
  const sgpa = Number((weightedPoints / totalCredits).toFixed(2));
  const overallGrade = getGradeInfo(percentage);
  const failedSubjects = evaluated.filter((s) => !s.passed);
  const allPassed = failedSubjects.length === 0;

  return {
    subjects: evaluated,
    totalMarks,
    totalMaxMarks,
    totalCredits,
    percentage,
    sgpa,
    grade: allPassed ? overallGrade.grade : "F",
    label: allPassed ? overallGrade.label : "Needs Improvement",
    division: getDivision(percentage, allPassed),
    passed: allPassed,
    failedCount: failedSubjects.length,
  };
}
