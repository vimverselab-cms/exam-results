/* ==========================================================================
   result.js — validates the URL query and renders the certificate marksheet
   --------------------------------------------------------------------------
   Expected query: result.html?exam=ssc-test-2026&year=2026&roll=210101&reg=26041133
   Registration-only links are accepted when roll is omitted and the
   registration number matches exactly one result.
   ========================================================================== */

(function () {
  'use strict';

  var params = new URLSearchParams(window.location.search);
  var query = {
    exam: params.get('exam') || '',
    year: params.get('year') || '',
    roll: (params.get('roll') || '').trim(),
    reg: (params.get('reg') || '').trim()
  };

  var state = { result: null, report: null, exam: null, position: null };
  var loading = document.getElementById('resultLoading');
  var errorBox = document.getElementById('resultError');
  var wrap = document.getElementById('marksheetWrap');
  var inner = document.getElementById('sheetInner');
  var meta = document.getElementById('resultMeta');
  var footer = document.getElementById('printFooter');

  function lang() { return window.Portal ? Portal.lang() : 'bn'; }
  function t(key, vars) { return window.Portal ? Portal.t(key, vars) : key; }
  function esc(value) { return window.Portal ? Portal.esc(value) : String(value); }
  function num(value) { return window.Portal ? Portal.toBnDigits(value) : String(value); }

  function safe(value) {
    return value === null || value === undefined || value === '' ? '—' : String(value);
  }

  function subjectName(subject) {
    return lang() === 'bn' && subject.nameBn ? subject.nameBn : subject.name;
  }

  function showLoading() {
    if (loading) loading.hidden = false;
    if (errorBox) errorBox.hidden = true;
    if (wrap) wrap.hidden = true;
    var actions = document.getElementById('resultActions');
    if (actions) actions.hidden = true;
    if (meta) meta.textContent = t('result.loading');
  }

  function showError(reason) {
    if (loading) loading.hidden = true;
    if (wrap) wrap.hidden = true;
    if (errorBox) errorBox.hidden = false;
    document.body.classList.remove('has-stickybar');
    var after = document.getElementById('resultAfter');
    if (after) after.hidden = true;
    if (meta) meta.textContent = reason || '—';
    var actions = document.getElementById('resultActions');
    if (actions) actions.hidden = true;
    document.title = 'Result not found — ' + Portal.config.institutionName;
    var link = document.querySelector('[data-error-wa]');
    if (link) {
      var lines = ['Hi, I cannot find my result.'];
      if (query.exam) lines.push('Exam: ' + query.exam);
      if (query.roll) lines.push('Roll: ' + query.roll);
      if (query.reg) lines.push('Reg: ' + query.reg);
      link.setAttribute('href', Portal.waLink(lines.join('\n')));
    }
    Portal.refreshIcons();
  }

  function buildSheet() {
    var result = state.result;
    var exam = state.exam;
    var report = state.report;
    var position = state.position;
    var groupKey = result.group;
    var groupLabel = t('group.' + groupKey);
    var statusLabel = report.passed ? t('sheet.passed') : t('sheet.failed');
    var stampWord = report.passed ? 'PASSED' : 'FAILED';

    var rows = report.rows.map(function (row) {
      return '<tr>' +
        '<td class="num" style="color:#64748b;font-size:8.5pt">' + esc(row.code) + '</td>' +
        '<td><span class="subject-name">' + esc(subjectName(row)) + '</span>' + (row.optional ? '<span class="opt-tag">' + esc(t('sheet.optional')) + '</span>' : '') + '</td>' +
        '<td class="num hide-sm">' + row.full + '</td>' +
        '<td class="num' + (row.failed ? ' fail-mark' : '') + '">' + row.mark + '</td>' +
        '<td class="num' + (row.failed ? ' grade-f' : '') + '">' + esc(row.grade) + '</td>' +
        '<td class="num">' + row.point.toFixed(2) + '</td>' +
      '</tr>';
    }).join('');

    var summary = [
      { label: t('sheet.totalMarks'), value: report.total + ' / ' + report.fullTotal, sub: Math.round(report.percent) + '%' },
      { label: t('sheet.gpa'), value: window.Grading.formatGpa(report.gpa), sub: window.Grading.gpaGrade(report.gpa) },
      { label: report.hasOptional ? t('sheet.withoutOptional') : t('sheet.session'), value: report.hasOptional ? window.Grading.formatGpa(report.gpaWithoutOptional) : String(exam.year), sub: report.hasOptional ? t('sheet.gpa') : '' },
      { label: t('sheet.position'), value: report.passed && position.position ? position.position + ' / ' + position.of : '—', sub: report.passed && position.position ? groupLabel : '' }
    ];

    var info = [
      { key: t('sheet.name'), value: result.name },
      { key: t('sheet.roll'), value: result.roll },
      { key: t('sheet.reg'), value: result.reg },
      { key: t('sheet.group'), value: groupLabel },
      { key: t('sheet.father'), value: result.father },
      { key: t('sheet.mother'), value: result.mother },
      { key: t('sheet.dob'), value: result.dob ? Portal.formatDate(result.dob) : '—' },
      { key: t('sheet.session'), value: String(exam.year) }
    ].map(function (cell) {
      return '<div class="student-cell"><p class="student-label">' + esc(cell.key) + '</p><p class="student-value' + (cell.key === t('sheet.roll') || cell.key === t('sheet.reg') ? ' num' : '') + '">' + esc(safe(cell.value)) + '</p></div>';
    }).join('');

    return '' +
      '<div class="sheet-head">' +
        '<img class="sheet-logo" src="' + esc((Portal.config.logo || {}).light || '/assets/img/logo-light.svg') + '" alt="" width="56" height="56">' +
        '<div class="sheet-head-text">' +
          '<p class="sheet-inst-name">' + esc(Portal.config.institutionName) + '</p>' +
          '<p class="sheet-inst-meta"><span>EIIN ' + esc(Portal.config.eiin) + '</span><span>' + esc(Portal.config.address) + '</span><span>Exam office</span></p>' +
        '</div>' +
        '<div class="sheet-verified">' +
          '<i data-lucide="shield-check"></i>' +
          '<strong>' + esc(t('sheet.verified')) + '</strong>' +
          '<span>' + esc(t('sheet.verifiedSub')) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="sheet-title-row">' +
        '<div>' +
          '<h2 class="sheet-doc-title">' + esc(t('sheet.title')) + '</h2>' +
          '<p class="sheet-doc-sub">' + esc(t('sheet.subtitle')) + ' · ' + esc(Portal.examLabel(exam)) + '</p>' +
        '</div>' +
        '<span class="sheet-exam-chip">' + esc(exam.resultType || 'Result') + ' · ' + exam.year + '</span>' +
      '</div>' +
      '<div class="student-grid">' + info + '</div>' +
      '<div class="marks-table-wrap">' +
        '<table class="marks-table">' +
          '<caption class="sr-only">' + esc(t('sheet.subject')) + '</caption>' +
          '<thead><tr>' +
            '<th scope="col">' + esc(t('sheet.code')) + '</th>' +
            '<th scope="col">' + esc(t('sheet.subject')) + '</th>' +
            '<th scope="col" class="num hide-sm">' + esc(t('sheet.full')) + '</th>' +
            '<th scope="col" class="num">' + esc(t('sheet.obtained')) + '</th>' +
            '<th scope="col" class="num">' + esc(t('sheet.grade')) + '</th>' +
            '<th scope="col" class="num">' + esc(t('sheet.point')) + '</th>' +
          '</tr></thead>' +
          '<tbody>' + rows + '</tbody>' +
          '<tfoot><tr>' +
            '<td colspan="2">' + esc(t('sheet.total')) + '</td>' +
            '<td class="num hide-sm">' + report.fullTotal + '</td>' +
            '<td class="num">' + report.total + '</td>' +
            '<td colspan="2" style="color:' + (report.passed ? '#15803d' : '#b91c1c') + '">' + esc(statusLabel) + '</td>' +
          '</tr></tfoot>' +
        '</table>' +
      '</div>' +
      '<div class="sheet-summary">' +
        '<div class="summary-mini">' +
          summary.map(function (item) {
            return '<div class="summary-item"><p class="student-label">' + esc(item.label) + '</p><strong>' + esc(item.value) + '</strong><span>' + esc(item.sub) + '</span></div>';
          }).join('') +
        '</div>' +
        '<div class="gpa-badge">' +
          '<div class="gpa-badge-inner">' +
            '<div class="gpa-face' + (report.passed ? '' : ' fail') + '">' +
              '<div><p class="gpa-label">' + esc(t('sheet.gpa')) + '</p><p class="gpa-number">' + window.Grading.formatGpa(report.gpa) + '</p></div>' +
              '<div style="text-align:right"><p class="gpa-grade">' + esc(window.Grading.gpaGrade(report.gpa)) + '</p><i data-lucide="award" class="seal"></i></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="stamp-slot"><span class="stamp ' + (report.passed ? 'pass' : 'fail') + '" aria-hidden="true">' + stampWord + '</span></div>' +
      '</div>' +
      '<div class="sheet-foot">' +
        '<p class="sheet-note"><strong>' + esc(t('sheet.verified')) + '.</strong> ' + esc(t('sheet.note')) + '</p>' +
        '<div class="sign-row">' +
          '<div class="sign-block"><div class="sign-line"></div><p class="sign-name">' + esc(t('sheet.classTeacher')) + '</p><p class="sign-role">' + esc(t('sheet.signature')) + '</p></div>' +
          '<div class="sign-block"><div class="sign-line"></div><p class="sign-name">' + esc(t('sheet.controller')) + '</p><p class="sign-role">' + esc(t('sheet.signature')) + '</p></div>' +
          '<div class="sign-block"><div class="sign-line"></div><p class="sign-name">' + esc(t('sheet.principal')) + '</p><p class="sign-role">' + esc(t('sheet.signature')) + '</p></div>' +
        '</div>' +
      '</div>';
  }

  function render() {
    if (!state.result) return;
    var result = state.result;
    var exam = state.exam;

    if (loading) loading.hidden = true;
    if (errorBox) errorBox.hidden = true;
    if (wrap) wrap.hidden = false;
    var actions = document.getElementById('resultActions');
    if (actions) actions.hidden = false;
    inner.innerHTML = buildSheet();
    if (footer) {
      footer.textContent = t('sheet.printFooter', {
        institution: Portal.config.institutionName,
        date: Portal.formatDate(exam.publishedAt)
      });
    }
    if (meta) {
      meta.textContent = Portal.examLabel(exam) + ' · ' + t('search.rollShort') + ' ' + result.roll + ' · ' + result.name;
    }
    document.title = 'Marksheet — ' + result.name + ' · ' + Portal.examLabel(exam);

    var rescrutinyHref = '/services?' + new URLSearchParams({
      exam: exam.id,
      roll: result.roll,
      reg: result.reg,
      name: result.name,
      type: 'rescrutiny'
    }).toString() + '#rescrutiny';
    document.querySelectorAll('[data-rescrutiny-link]').forEach(function (link) {
      link.setAttribute('href', rescrutinyHref);
    });

    document.body.classList.add('has-stickybar');
    var after = document.getElementById('resultAfter');
    if (after) after.hidden = false;
    Portal.refreshIcons();
    window.setTimeout(function () {
      document.querySelectorAll('.chart-bar').forEach(function (bar) { bar.classList.add('in'); });
    }, 40);
  }

  function saveRecent() {
    var result = state.result;
    var key = (Portal.config.storageKeys || {}).recent || 'er.recent.v1';
    var list = Portal.readJSON(key, []);
    if (!Array.isArray(list)) list = [];
    var entry = {
      examId: state.exam.id,
      roll: result.roll,
      reg: result.reg,
      name: result.name,
      gpa: state.report.gpa,
      at: new Date().toISOString()
    };
    list = list.filter(function (item) {
      return !(item && item.examId === entry.examId && String(item.roll) === String(entry.roll));
    });
    list.unshift(entry);
    Portal.writeJSON(key, list.slice(0, 5));

    Portal.writeJSON((Portal.config.storageKeys || {}).lastSearch || 'er.lastSearch.v1', {
      examId: state.exam.id,
      year: state.exam.year,
      roll: result.roll,
      reg: result.reg,
      at: new Date().toISOString()
    });
  }

  function renderRecent() {
    var list = document.getElementById('recentList');
    if (!list) return;
    var rows = Portal.readJSON((Portal.config.storageKeys || {}).recent || 'er.recent.v1', []);
    if (!Array.isArray(rows) || !rows.length) {
      list.innerHTML = '<p class="text-[11.5px] leading-relaxed text-muted">' + esc(t('result.recentEmpty')) + '</p>';
      return;
    }
    list.innerHTML = rows.slice(0, 5).map(function (item) {
      if (!item || !item.examId || !item.roll) return '';
      var exam = window.Grading.examById(item.examId);
      var params = new URLSearchParams();
      params.set('exam', item.examId);
      params.set('roll', item.roll);
      if (item.reg) params.set('reg', item.reg);
      if (exam) params.set('year', exam.year);
      return '<a class="history-row" href="/result?' + params.toString() + '">' +
        '<span style="min-width:0"><strong>' + esc(item.name || 'Student') + '</strong><br><span>' + (exam ? esc(Portal.examLabel(exam)) : '') + '</span></span>' +
        '<span class="num">' + (item.gpa !== undefined ? window.Grading.formatGpa(item.gpa) : '') + '</span>' +
        '<i data-lucide="chevron-right"></i>' +
      '</a>';
    }).join('');
    Portal.refreshIcons();
  }

  function verify() {
    if (!query.exam) {
      showError(t('result.invalid'));
      return;
    }
    var exam = window.Grading.examById(query.exam);
    if (!exam || exam.published === false) {
      showError(t('result.notFoundTitle'));
      return;
    }
    if (query.year && Number(query.year) !== Number(exam.year)) {
      showError(t('result.notFoundTitle'));
      return;
    }
    if (!query.roll && !query.reg) {
      showError(t('result.invalid'));
      return;
    }
    if (query.roll && !/^\d{8}$/.test(query.reg)) {
      showError(t('result.invalidReg'));
      return;
    }

    var result = null;
    if (query.roll) {
      result = window.Grading.findResult(exam.id, query.roll, query.reg);
    } else {
      result = window.Grading.findByReg(exam.id, query.reg);
    }

    if (!result) {
      showError(t('result.notFoundTitle'));
      return;
    }

    state.result = result;
    state.exam = exam;
    state.report = window.Grading.evaluate(result);
    state.position = window.Grading.positionFor(result);

    saveRecent();
    render();
    renderRecent();
  }

  function copyLink() {
    var done = function () { Portal.toast(t('result.copied'), 'success'); };
    var fail = function () {
      try {
        var area = document.createElement('textarea');
        area.value = window.location.href;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        done();
      } catch (error) {
        Portal.toast(t('result.copyFail'), 'error');
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(window.location.href).then(done).catch(fail);
    } else {
      fail();
    }
  }

  function bind() {
    document.addEventListener('click', function (event) {
      if (event.target.closest('[data-print]')) {
        event.preventDefault();
        window.print();
        return;
      }
      if (event.target.closest('[data-copy]')) {
        event.preventDefault();
        copyLink();
      }
    });

    document.addEventListener('portal:lang', function () {
      if (state.result) {
        render();
        renderRecent();
      } else if (meta) {
        meta.textContent = '—';
      }
    });
  }

  function init() {
    showLoading();
    bind();
    renderRecent();
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(verify, reduced ? 0 : 480);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
