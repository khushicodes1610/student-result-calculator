export function createSubjectRow(subject = { name: "", marks: "", maxMarks: 100, credits: 4 }) {
  const row = document.createElement("tr");
  row.className = "subject-row";
  row.innerHTML = `
    <td>
      <input type="text" class="input subject-name" placeholder="e.g. Data Structures" value="${escapeAttr(subject.name)}" aria-label="Subject name" required />
    </td>
    <td>
      <input type="number" class="input subject-marks" min="0" step="0.5" placeholder="0" value="${escapeAttr(subject.marks)}" aria-label="Marks obtained" required />
    </td>
    <td>
      <input type="number" class="input subject-max" min="1" step="1" value="${escapeAttr(subject.maxMarks ?? 100)}" aria-label="Maximum marks" required />
    </td>
    <td>
      <input type="number" class="input subject-credits" min="1" max="10" step="1" value="${escapeAttr(subject.credits ?? 4)}" aria-label="Subject credits" required />
    </td>
    <td class="row-actions">
      <button type="button" class="btn-icon remove-row" aria-label="Remove subject" title="Remove subject">&times;</button>
    </td>
  `;
  return row;
}

export function readSubjectsFromTable(tbody) {
  return Array.from(tbody.querySelectorAll(".subject-row")).map((row) => ({
    name: row.querySelector(".subject-name").value.trim(),
    marks: row.querySelector(".subject-marks").value,
    maxMarks: row.querySelector(".subject-max").value,
    credits: row.querySelector(".subject-credits").value,
  }));
}

export function renderResult(elements, studentName, semester, result, stats) {
  elements.resultsSection.hidden = false;
  elements.resStudent.textContent = studentName || "Unnamed Student";
  elements.resSemester.textContent = semester || "Semester Report";
  elements.resTotal.textContent = `${result.totalMarks} / ${result.totalMaxMarks}`;
  elements.resPercent.textContent = `${result.percentage}%`;
  elements.resSgpa.textContent = result.sgpa.toFixed(2);
  elements.resGrade.textContent = result.grade;
  elements.resGrade.className = `badge grade-${result.passed ? "pass" : "fail"}`;
  elements.resDivision.textContent = result.division;

  elements.statAvg.textContent = `${stats.average}%`;
  elements.statMedian.textContent = `${stats.median}%`;
  elements.statBest.textContent = stats.highest ? `${stats.highest.name} (${stats.highest.percentage}%)` : "-";
  elements.statLow.textContent = stats.lowest ? `${stats.lowest.name} (${stats.lowest.percentage}%)` : "-";

  elements.subjectBreakdown.innerHTML = result.subjects
    .map(
      (s) => `
      <tr>
        <td>${escapeHtml(s.name)}</td>
        <td>${s.marks} / ${s.maxMarks}</td>
        <td>${s.credits}</td>
        <td>${s.percentage}%</td>
        <td><span class="badge grade-${s.passed ? "pass" : "fail"}">${s.grade}</span></td>
        <td>${s.passed ? "Pass" : "Fail"}</td>
      </tr>`
    )
    .join("");

  const maxCount = Math.max(1, ...Object.values(stats.distribution));
  elements.gradeChart.innerHTML = Object.entries(stats.distribution)
    .map(([grade, count]) => {
      const width = Math.round((count / maxCount) * 100);
      return `
      <div class="bar-row">
        <span class="bar-label">${grade}</span>
        <div class="bar-track">
          <div class="bar-fill" style="width:${width}%"></div>
        </div>
        <span class="bar-count">${count}</span>
      </div>`;
    })
    .join("");
}

export function renderHistory(container, history, onLoad, onDelete) {
  if (!history.length) {
    container.innerHTML = `<p class="muted">No saved results yet. Calculate and click "Save Result".</p>`;
    return;
  }

  container.innerHTML = history
    .map((item) => {
      const date = new Date(item.savedAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      return `
      <div class="history-item">
        <div>
          <strong>${escapeHtml(item.studentName || "Unnamed Student")}</strong>
          <span class="muted"> &middot; ${escapeHtml(item.semester || "Semester")} &middot; ${date}</span>
          <div class="history-meta">${item.result.percentage}% &middot; SGPA ${item.result.sgpa.toFixed(2)} &middot; Grade ${item.result.grade}</div>
        </div>
        <div class="history-actions">
          <button type="button" class="btn btn-sm btn-ghost" data-load="${escapeAttr(item.id)}">Load</button>
          <button type="button" class="btn btn-sm btn-danger" data-delete="${escapeAttr(item.id)}">Delete</button>
        </div>
      </div>`;
    })
    .join("");

  container.querySelectorAll("[data-load]").forEach((btn) => {
    btn.addEventListener("click", () => onLoad(btn.dataset.load));
  });
  container.querySelectorAll("[data-delete]").forEach((btn) => {
    btn.addEventListener("click", () => onDelete(btn.dataset.delete));
  });
}

export function showToast(el, message, isError = false) {
  el.textContent = message;
  el.className = `toast show ${isError ? "toast-error" : "toast-ok"}`;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.className = "toast";
  }, 2600);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("'", "&#39;");
}
