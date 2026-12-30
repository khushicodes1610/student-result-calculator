import { calculateResult } from "./grading.js";
import { analyzeSubjects } from "./analytics.js";
import { clearHistory, deleteResult, loadHistory, saveResult } from "./storage.js";
import { formatResultAsCsv, formatResultAsText, sanitizeFilename, triggerDownload } from "./export.js";
import { applyTheme, getPreferredTheme, toggleTheme } from "./theme.js";
import { createSubjectRow, readSubjectsFromTable, renderHistory, renderResult, showToast } from "./ui.js";

const DEFAULT_SUBJECTS = [
  { name: "Data Structures", marks: 88, maxMarks: 100, credits: 4 },
  { name: "Operating Systems", marks: 81, maxMarks: 100, credits: 4 },
  { name: "Web Development", marks: 94, maxMarks: 100, credits: 3 },
  { name: "Discrete Mathematics", marks: 76, maxMarks: 100, credits: 4 },
  { name: "Digital Electronics", marks: 72, maxMarks: 100, credits: 3 },
];

const $ = (id) => document.getElementById(id);

const elements = {
  form: $("result-form"),
  studentName: $("student-name"),
  semester: $("semester"),
  tbody: $("subjects-tbody"),
  addSubjectBtn: $("add-subject-btn"),
  resetBtn: $("reset-btn"),
  themeBtn: $("theme-toggle-btn"),
  resultsSection: $("results-section"),
  resStudent: $("res-student"),
  resSemester: $("res-semester"),
  resTotal: $("res-total"),
  resPercent: $("res-percent"),
  resSgpa: $("res-sgpa"),
  resGrade: $("res-grade"),
  resDivision: $("res-division"),
  statAvg: $("stat-avg"),
  statMedian: $("stat-median"),
  statBest: $("stat-best"),
  statLow: $("stat-low"),
  subjectBreakdown: $("subject-breakdown"),
  gradeChart: $("grade-chart"),
  saveBtn: $("save-btn"),
  csvBtn: $("export-csv-btn"),
  txtBtn: $("export-txt-btn"),
  printBtn: $("print-btn"),
  historyList: $("history-list"),
  clearHistoryBtn: $("clear-history-btn"),
  toast: $("toast"),
};

let latestSnapshot = null;

function setSubjects(subjects) {
  elements.tbody.innerHTML = "";
  subjects.forEach((subject) => elements.tbody.appendChild(createSubjectRow(subject)));
}

function refreshHistory() {
  const history = loadHistory();
  renderHistory(
    elements.historyList,
    history,
    (id) => {
      const item = history.find((entry) => entry.id === id);
      if (!item) return;
      elements.studentName.value = item.studentName || "";
      elements.semester.value = item.semester || "";
      setSubjects(item.result.subjects);
      latestSnapshot = item;
      renderResult(elements, item.studentName, item.semester, item.result, analyzeSubjects(item.result.subjects));
      showToast(elements.toast, "Saved result loaded.");
    },
    (id) => {
      deleteResult(id);
      refreshHistory();
      showToast(elements.toast, "Removed from history.");
    }
  );
}

function updateThemeIcon(theme) {
  elements.themeBtn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
}

function init() {
  const initialTheme = applyTheme(getPreferredTheme());
  updateThemeIcon(initialTheme);
  setSubjects(DEFAULT_SUBJECTS);
  refreshHistory();

  elements.themeBtn.addEventListener("click", () => {
    updateThemeIcon(toggleTheme());
  });

  elements.addSubjectBtn.addEventListener("click", () => {
    elements.tbody.appendChild(createSubjectRow());
  });

  elements.tbody.addEventListener("click", (event) => {
    const removeBtn = event.target.closest(".remove-row");
    if (!removeBtn) return;
    if (elements.tbody.children.length <= 1) {
      showToast(elements.toast, "At least one subject is required.", true);
      return;
    }
    removeBtn.closest("tr").remove();
  });

  elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      const studentName = elements.studentName.value.trim();
      const semester = elements.semester.value.trim();
      const rawSubjects = readSubjectsFromTable(elements.tbody);
      const result = calculateResult(rawSubjects);
      const stats = analyzeSubjects(result.subjects);
      latestSnapshot = { studentName, semester, result };
      renderResult(elements, studentName, semester, result, stats);
      showToast(elements.toast, `Result calculated: ${result.percentage}% (${result.grade})`);
    } catch (error) {
      showToast(elements.toast, error.message, true);
    }
  });

  elements.resetBtn.addEventListener("click", () => {
    elements.form.reset();
    setSubjects([{ name: "", marks: "", maxMarks: 100, credits: 4 }]);
    elements.resultsSection.hidden = true;
    latestSnapshot = null;
  });

  elements.saveBtn.addEventListener("click", () => {
    if (!latestSnapshot) return;
    saveResult(latestSnapshot);
    refreshHistory();
    showToast(elements.toast, "Result saved to local history.");
  });

  elements.csvBtn.addEventListener("click", () => {
    if (!latestSnapshot) return;
    const { studentName, semester, result } = latestSnapshot;
    const filename = `${sanitizeFilename(studentName)}-result.csv`;
    triggerDownload(formatResultAsCsv(studentName, semester, result), filename, "text/csv;charset=utf-8");
  });

  elements.txtBtn.addEventListener("click", () => {
    if (!latestSnapshot) return;
    const { studentName, semester, result } = latestSnapshot;
    const filename = `${sanitizeFilename(studentName)}-result.txt`;
    triggerDownload(formatResultAsText(studentName, semester, result), filename);
  });

  elements.printBtn.addEventListener("click", () => window.print());

  elements.clearHistoryBtn.addEventListener("click", () => {
    clearHistory();
    refreshHistory();
    showToast(elements.toast, "History cleared.");
  });
}

init();
