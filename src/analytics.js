export function computeMedian(values) {
  if (!Array.isArray(values) || values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return Number(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(2));
  }
  return Number(sorted[mid].toFixed(2));
}

export function buildGradeDistribution(subjects) {
  const counts = { O: 0, "A+": 0, A: 0, "B+": 0, B: 0, C: 0, P: 0, F: 0 };
  for (const subject of subjects) {
    if (Object.hasOwn(counts, subject.grade)) {
      counts[subject.grade] += 1;
    }
  }
  return counts;
}

export function analyzeSubjects(subjects) {
  if (!Array.isArray(subjects) || subjects.length === 0) {
    return {
      average: 0,
      median: 0,
      highest: null,
      lowest: null,
      passedCount: 0,
      failedCount: 0,
      distribution: buildGradeDistribution([]),
    };
  }

  const percentages = subjects.map((s) => s.percentage);
  const average = Number(
    (percentages.reduce((sum, val) => sum + val, 0) / percentages.length).toFixed(2)
  );
  const median = computeMedian(percentages);

  let highest = subjects[0];
  let lowest = subjects[0];
  let passedCount = 0;

  for (const subject of subjects) {
    if (subject.percentage > highest.percentage) highest = subject;
    if (subject.percentage < lowest.percentage) lowest = subject;
    if (subject.passed) passedCount += 1;
  }

  return {
    average,
    median,
    highest: { name: highest.name, percentage: highest.percentage, grade: highest.grade },
    lowest: { name: lowest.name, percentage: lowest.percentage, grade: lowest.grade },
    passedCount,
    failedCount: subjects.length - passedCount,
    distribution: buildGradeDistribution(subjects),
  };
}
