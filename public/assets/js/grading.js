/* ==========================================================================
   grading.js — grade, GPA, pass/fail and position helpers
   --------------------------------------------------------------------------
   Rules implemented:
   • Each subject mark maps to a grade letter and grade point from
     EXAM_DATA.grading (highest matching `min` wins).
   • Any F in the published subject list means the student has failed and
     GPA is 0.00.
   • The optional / 4th subject contributes only the points above the
     configured bonus threshold (default 2). Its marks are still shown.
   • GPA is capped at 5.00 and rounded to two decimals.
   ========================================================================== */

(function () {
  'use strict';

  function data() {
    return window.EXAM_DATA || { grading: [], subjects: {}, results: [] };
  }

  function gradeForMark(mark) {
    var scale = data().grading || [];
    var value = Number(mark);
    if (isNaN(value)) return scale[scale.length - 1] || { grade: 'F', point: 0, min: 0 };
    for (var i = 0; i < scale.length; i++) {
      if (value >= scale[i].min) return scale[i];
    }
    return scale[scale.length - 1] || { grade: 'F', point: 0, min: 0 };
  }

  function subjectsFor(group) {
    return (data().subjects || {})[group] || [];
  }

  function evaluate(result) {
    if (!result) return null;
    var subjects = subjectsFor(result.group);
    var optionalCode = result.optionalSubject || '';
    var rows = subjects.map(function (subject) {
      var mark = Number(result.marks && result.marks[subject.code]);
      var info = gradeForMark(mark);
      return {
        code: subject.code,
        name: subject.name,
        nameBn: subject.nameBn,
        full: subject.full,
        pass: subject.pass,
        mark: isNaN(mark) ? 0 : mark,
        grade: info.grade,
        point: info.point,
        optional: subject.code === optionalCode,
        failed: info.grade === 'F'
      };
    });

    var total = rows.reduce(function (sum, row) { return sum + row.mark; }, 0);
    var fullTotal = rows.reduce(function (sum, row) { return sum + row.full; }, 0);
    var core = rows.filter(function (row) { return !row.optional; });
    var corePoints = core.reduce(function (sum, row) { return sum + row.point; }, 0);
    var coreGpa = core.length ? corePoints / core.length : 0;

    var failed = rows.some(function (row) { return row.failed; });
    var optionalRow = rows.filter(function (row) { return row.optional; })[0];
    var bonusAbove = Number(window.CONFIG && CONFIG.optionalSubjectBonusAbove);
    if (isNaN(bonusAbove)) bonusAbove = 2;
    var bonus = optionalRow ? Math.max(0, optionalRow.point - bonusAbove) : 0;
    var gpa = failed ? 0 : Math.min(5, (corePoints + bonus) / (core.length || 1));

    return {
      rows: rows,
      total: total,
      fullTotal: fullTotal,
      percent: fullTotal ? (total / fullTotal) * 100 : 0,
      coreGpa: Math.round(coreGpa * 100) / 100,
      gpa: Math.round(gpa * 100) / 100,
      gpaWithoutOptional: Math.round((failed ? 0 : coreGpa) * 100) / 100,
      hasOptional: !!optionalRow,
      optional: optionalRow || null,
      failed: failed,
      passed: !failed,
      status: failed ? 'FAILED' : 'PASSED'
    };
  }

  function gpaGrade(gpa) {
    var value = Number(gpa);
    if (value >= 5) return 'A+';
    if (value >= 4) return 'A';
    if (value >= 3.5) return 'A-';
    if (value >= 3) return 'B';
    if (value >= 2) return 'C';
    if (value >= 1) return 'D';
    return 'F';
  }

  function formatGpa(gpa) {
    return (Math.round(Number(gpa) * 100) / 100).toFixed(2);
  }

  function findResult(examId, roll, reg) {
    var list = (data().results || []).filter(function (row) {
      if (examId && row.examId !== examId) return false;
      return true;
    });
    var byRoll = list.filter(function (row) { return String(row.roll) === String(roll); });
    if (reg) byRoll = byRoll.filter(function (row) { return String(row.reg) === String(reg); });
    return byRoll[0] || null;
  }

  /* Registration-only search: returns the single match, or null if ambiguous. */
  function findByReg(examId, reg) {
    var matches = (data().results || []).filter(function (row) {
      return String(row.reg) === String(reg) && (!examId || row.examId === examId);
    });
    return matches.length === 1 ? matches[0] : null;
  }

  /* Rank inside the same exam + group. Ties share a position. */
  function positionFor(result) {
    if (!result) return { position: 0, of: 0 };
    var peers = (data().results || []).filter(function (row) {
      return row.examId === result.examId && row.group === result.group;
    });
    var scored = peers.map(function (row) {
      var report = evaluate(row);
      return { key: row.roll, gpa: report.gpa, total: report.total };
    }).sort(function (a, b) {
      return (b.gpa - a.gpa) || (b.total - a.total);
    });
    var mine = scored.filter(function (row) { return row.key === result.roll; })[0];
    if (!mine) return { position: 0, of: scored.length };
    var position = 1 + scored.filter(function (row) {
      return (row.gpa > mine.gpa) || (row.gpa === mine.gpa && row.total > mine.total);
    }).length;
    return { position: position, of: scored.length };
  }

  function examById(id) {
    return (data().exams || []).filter(function (exam) { return exam.id === id; })[0] || null;
  }

  function examLabel(exam, lang) {
    if (!exam) return '';
    var name = lang === 'bn' && exam.nameBn ? exam.nameBn : exam.name;
    return name + ' ' + exam.year;
  }

  window.Grading = {
    gradeForMark: gradeForMark,
    subjectsFor: subjectsFor,
    evaluate: evaluate,
    gpaGrade: gpaGrade,
    formatGpa: formatGpa,
    findResult: findResult,
    findByReg: findByReg,
    positionFor: positionFor,
    examById: examById,
    examLabel: examLabel
  };
})();
