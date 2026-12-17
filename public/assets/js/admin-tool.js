/* ==========================================================================
   admin-tool.js — CSV → results.js, entirely in the browser
   --------------------------------------------------------------------------
   Parses pasted CSV or a local file with FileReader. No network requests.
   Validation rules: 6-digit roll, 8-digit registration, known group, every
   subject in the group needs a mark, marks 0–100, optional subject must exist
   in the group. Invalid rows are skipped in the generated output.
   ========================================================================== */

(function () {
  'use strict';

  var CSV_INPUT = document.getElementById('csvInput');
  if (!CSV_INPUT) return;

  var CONFIG = window.CONFIG;
  var DATA = window.EXAM_DATA;

  var examTarget = document.getElementById('examTarget');
  var csvFile = document.getElementById('csvFile');
  var mappingGrid = document.getElementById('mappingGrid');
  var subjectMap = document.getElementById('subjectMap');
  var previewBody = document.getElementById('previewBody');
  var previewMeta = document.getElementById('previewMeta');
  var issuesBox = document.getElementById('issues');
  var codeOut = document.getElementById('codeOut');
  var parseBtn = document.getElementById('parseBtn');
  var generateBtn = document.getElementById('generateBtn');
  var copyBtn = document.getElementById('copyBtn');
  var downloadBtn = document.getElementById('downloadBtn');

  var FIELDS = [
    { key: 'roll', label: 'Roll', aliases: ['roll', 'rollno', 'rollnumber', 'rollnum'] },
    { key: 'reg', label: 'Registration', aliases: ['reg', 'registration', 'regno', 'registrationno', 'regnumber'] },
    { key: 'name', label: 'Student name', aliases: ['name', 'studentname', 'student'] },
    { key: 'father', label: 'Father', aliases: ['father', 'fathername', 'guardian'] },
    { key: 'mother', label: 'Mother', aliases: ['mother', 'mothername'] },
    { key: 'group', label: 'Group', aliases: ['group', 'stream', 'section'] },
    { key: 'dob', label: 'Date of birth', aliases: ['dob', 'dateofbirth', 'birthdate'] },
    { key: 'optional', label: 'Optional subject code', aliases: ['optional', 'optionalsubject', 'optionalcode', '4thsubject'] }
  ];

  var state = {
    headers: [],
    rows: [],
    mapping: {},
    subjectCols: [],
    preview: [],
    valid: [],
    generated: ''
  };

  var SAMPLE_CSV = [
    'roll,reg,name,father,mother,group,dob,optionalSubject,101,107,109,174,176,178,126,154',
    '210501,26070011,Farhan Kabir,Md. Kabir Ahmed,Rokeya Begum,science,2009-04-12,126,78,72,68,64,70,73,61,88',
    '210502,26070022,Mim Akter,Jalal Uddin,Shahida Begum,science,2010-02-19,,84,79,75,71,68,77,66,92',
    '210503,26070033,Samiul Islam,Anisur Rahman,Nasima Akter,science,2009-09-03,178,65,58,52,49,55,47,44,72'
  ].join('\n');

  function t(key) { return window.Portal ? window.Portal.t(key) : key; }
  function esc(value) { return window.Portal ? window.Portal.esc(value) : String(value); }
  function digits(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/[০-৯]/g, function (digit) { return String('০১২৩৪৫৬৭৮৯'.indexOf(digit)); })
      .trim();
  }
  function normaliseHeader(value) {
    return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }
  function normaliseGroup(value) {
    var key = normaliseHeader(value);
    if (key.indexOf('sci') === 0) return 'science';
    if (key.indexOf('bus') === 0 || key.indexOf('commerce') === 0) return 'business';
    if (key.indexOf('hum') === 0 || key.indexOf('arts') === 0) return 'humanities';
    return '';
  }
  function quote(value) { return JSON.stringify(String(value === null || value === undefined ? '' : value)); }

  function knownCodes() {
    var codes = {};
    Object.keys(DATA.subjects || {}).forEach(function (group) {
      (DATA.subjects[group] || []).forEach(function (subject) { codes[subject.code] = true; });
    });
    return codes;
  }

  function toast(message, type) {
    if (window.Portal) { window.Portal.toast(message, type); return; }
    window.alert(message);
  }

  /* --------------------------------------------------------------- CSV input */
  function parseCSV(text) {
    var rows = [];
    var row = [];
    var field = '';
    var quoted = false;
    var source = String(text || '').replace(/^\uFEFF/, '');

    for (var i = 0; i < source.length; i++) {
      var char = source.charAt(i);
      var next = source.charAt(i + 1);
      if (quoted) {
        if (char === '"' && next === '"') { field += '"'; i++; }
        else if (char === '"') { quoted = false; }
        else { field += char; }
      } else if (char === '"') {
        quoted = true;
      } else if (char === ',') {
        row.push(field); field = '';
      } else if (char === '\n' || char === '\r') {
        if (char === '\r' && next === '\n') i++;
        row.push(field); field = '';
        if (row.some(function (cell) { return String(cell).trim() !== ''; })) rows.push(row);
        row = [];
      } else {
        field += char;
      }
    }
    row.push(field);
    if (row.some(function (cell) { return String(cell).trim() !== ''; })) rows.push(row);
    return rows;
  }

  function autoMap() {
    state.mapping = {};
    FIELDS.forEach(function (field) {
      var found = state.headers.findIndex(function (header) {
        var clean = normaliseHeader(header);
        if (!clean) return false;
        return field.aliases.some(function (alias) { return clean === alias || clean.indexOf(alias) === 0; });
      });
      state.mapping[field.key] = found;
    });
  }

  function renderMapping() {
    mappingGrid.innerHTML = FIELDS.map(function (field) {
      var selected = state.mapping[field.key];
      return '<div class="map-row"><label for="map-' + field.key + '">' + esc(field.label) + '</label>' +
        '<select class="select" id="map-' + field.key + '" data-map="' + field.key + '">' +
          '<option value="">— not in CSV —</option>' +
          state.headers.map(function (header, index) {
            return '<option value="' + index + '"' + (selected === index ? ' selected' : '') + '>' + esc(header) + '</option>';
          }).join('') +
        '</select></div>';
    }).join('');

    if (!state.subjectCols.length) {
      subjectMap.innerHTML = '<span class="text-[11px] text-muted">No subject-code columns found. Use headers like 101, 174.</span>';
      return;
    }
    subjectMap.innerHTML = state.subjectCols.map(function (column) {
      return '<label class="checkbox" style="padding:6px 10px;border:1px solid var(--border);border-radius:999px;background:var(--surface)">' +
        '<input type="checkbox" data-subject-col="' + column.index + '"' + (column.checked ? ' checked' : '') + '>' +
        '<span class="num text-[11px] font-bold">' + esc(column.code) + '</span>' +
      '</label>';
    }).join('');
  }

  function subjectColumns() {
    return state.subjectCols.filter(function (column) {
      var box = subjectMap.querySelector('[data-subject-col="' + column.index + '"]');
      return box ? box.checked : column.checked;
    });
  }

  function cell(row, key) {
    var index = state.mapping[key];
    if (index === undefined || index === '' || index === null) return '';
    return row[index] === undefined ? '' : String(row[index]).trim();
  }

  /* -------------------------------------------------------------- validation */
  function preview() {
    if (!state.rows.length) return;
    var codes = knownCodes();
    var subjectCols = subjectColumns();
    var seenRolls = {};
    var rows = [];
    var valid = [];
    var issues = [];

    var unknownCols = subjectCols.filter(function (column) { return !codes[column.code]; });
    unknownCols.forEach(function (column) {
      issues.push({ row: 0, text: 'Column “' + column.code + '” is not a known subject code. Rows with a mark in it will be rejected.' });
    });

    state.rows.forEach(function (row, index) {
      var rowNumber = index + 2; /* header is line 1 */
      var errors = [];
      var roll = digits(cell(row, 'roll'));
      var reg = digits(cell(row, 'reg'));
      var name = cell(row, 'name');
      var groupRaw = cell(row, 'group');
      var group = normaliseGroup(groupRaw);
      var optional = digits(cell(row, 'optional')).replace(/\D/g, '');
      var marks = {};

      if (!/^\d{6}$/.test(roll)) errors.push('roll must be 6 digits');
      if (!/^\d{8}$/.test(reg)) errors.push('registration must be 8 digits');
      if (name.length < 2) errors.push('name is missing');
      if (!group) errors.push('group “' + (groupRaw || 'blank') + '” is not recognised');
      if (roll) {
        if (seenRolls[roll]) errors.push('duplicate roll ' + roll);
        seenRolls[roll] = true;
      }

      if (group) {
        var catalog = (DATA.subjects || {})[group] || [];
        catalog.forEach(function (subject) {
          var column = subjectCols.filter(function (item) { return item.code === subject.code; })[0];
          if (!column) {
            errors.push('no column for ' + subject.code);
            return;
          }
          var raw = digits(row[column.index]);
          if (raw === '') {
            errors.push('mark missing for ' + subject.code);
            return;
          }
          var mark = Number(raw);
          if (isNaN(mark) || mark < 0 || mark > 100) {
            errors.push('mark ' + subject.code + ' must be 0–100');
            return;
          }
          marks[subject.code] = Math.round(mark);
        });

        subjectCols.forEach(function (column) {
          var inCatalog = catalog.some(function (subject) { return subject.code === column.code; });
          var raw = digits(row[column.index]);
          if (!inCatalog && raw !== '') errors.push('subject ' + column.code + ' is not in ' + group);
        });

        if (optional) {
          var exists = catalog.some(function (subject) { return subject.code === optional; });
          if (!exists) errors.push('optional ' + optional + ' is not in ' + group);
          else if (marks[optional] === undefined) errors.push('optional mark ' + optional + ' is missing');
        }
      }

      var entry = {
        rowNumber: rowNumber,
        roll: roll,
        reg: reg,
        name: name,
        group: group,
        marks: marks,
        errors: errors
      };
      rows.push(entry);

      if (errors.length) {
        errors.forEach(function (message) {
          issues.push({ row: rowNumber, text: message });
        });
      } else {
        valid.push({
          examId: examTarget.value,
          roll: roll,
          reg: reg,
          name: name,
          father: cell(row, 'father'),
          mother: cell(row, 'mother'),
          group: group,
          institution: CONFIG.institutionName,
          dob: cell(row, 'dob'),
          optionalSubject: optional,
          marks: marks
        });
      }
    });

    state.preview = rows;
    state.valid = valid;

    previewMeta.textContent = rows.length + ' rows parsed · ' + valid.length + ' valid · ' + (rows.length - valid.length) + ' with errors';
    renderPreview();
    renderIssues(issues);
    generateBtn.disabled = valid.length === 0;
    if (!valid.length) {
      codeOut.textContent = 'No valid rows yet. Fix the errors above, then parse again.';
      copyBtn.disabled = true;
      downloadBtn.disabled = true;
    }
  }

  function renderPreview() {
    previewBody.innerHTML = state.preview.slice(0, 100).map(function (row) {
      var count = Object.keys(row.marks).length;
      return '<tr' + (row.errors.length ? ' class="has-error"' : '') + '>' +
        '<td class="num text-muted">' + row.rowNumber + '</td>' +
        '<td class="num">' + esc(row.roll || '—') + '</td>' +
        '<td class="num">' + esc(row.reg || '—') + '</td>' +
        '<td>' + esc(row.name || '—') + '</td>' +
        '<td>' + esc(row.group || '—') + '</td>' +
        '<td class="num">' + count + '</td>' +
        '<td class="' + (row.errors.length ? 'bad' : 'text-success') + '">' + (row.errors.length ? row.errors.length + ' issue' + (row.errors.length > 1 ? 's' : '') : 'OK') + '</td>' +
      '</tr>';
    }).join('');
  }

  function renderIssues(issues) {
    if (!issues.length) {
      issuesBox.innerHTML = '<div class="issue" style="border-color:var(--success-border);background:var(--success-soft);color:var(--success)"><i data-lucide="check-circle-2"></i><span>No validation errors. You can generate the file.</span></div>';
    } else {
      issuesBox.innerHTML = issues.slice(0, 40).map(function (issue) {
        return '<div class="issue"><i data-lucide="alert-triangle"></i><span>' +
          (issue.row ? '<strong>Line ' + issue.row + ':</strong> ' : '') + esc(issue.text) +
        '</span></div>';
      }).join('') + (issues.length > 40 ? '<p class="text-[10px] text-muted">Showing the first 40 of ' + issues.length + ' issues.</p>' : '');
    }
    window.Portal.refreshIcons();
  }

  /* ---------------------------------------------------------------- generate */
  function generate() {
    if (!state.valid.length) {
      toast('There are no valid rows to generate.', 'error');
      return;
    }
    var today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    var skipped = state.rows.length - state.valid.length;
    var lines = state.valid.map(function (row) {
      var marks = Object.keys(row.marks).map(function (code) {
        return '"' + code + '": ' + row.marks[code];
      }).join(', ');
      return '    { examId: ' + quote(row.examId) + ', roll: ' + quote(row.roll) + ', reg: ' + quote(row.reg) +
        ', name: ' + quote(row.name) + ', father: ' + quote(row.father) + ', mother: ' + quote(row.mother) +
        ', group: ' + quote(row.group) + ', institution: ' + quote(row.institution) + ', dob: ' + quote(row.dob) +
        ', optionalSubject: ' + quote(row.optionalSubject) + ', marks: { ' + marks + ' } }';
    });

    state.generated = '  /* Generated from CSV on ' + today + ' — ' + state.valid.length + ' rows' +
      (skipped ? ', ' + skipped + ' invalid row(s) skipped' : '') + '. */\n' +
      '  results: [\n' + lines.join(',\n') + '\n  ]';
    codeOut.textContent = state.generated;
    copyBtn.disabled = false;
    downloadBtn.disabled = false;
    toast(state.valid.length + ' rows generated' + (skipped ? ', ' + skipped + ' skipped' : ''), skipped ? 'info' : 'success');
  }

  function copyOutput() {
    if (!state.generated) return;
    var done = function () { toast('Generated JS copied', 'success'); };
    var fallback = function () {
      try {
        var area = document.createElement('textarea');
        area.value = state.generated;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        done();
      } catch (e) {
        toast('Could not copy. Select the code and copy manually.', 'error');
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(state.generated).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  function download(filename, content, mime) {
    var blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function parseAndPreview() {
    var raw = CSV_INPUT.value.trim();
    if (!raw) {
      toast('Paste a CSV first, or load the sample.', 'error');
      CSV_INPUT.focus();
      return;
    }
    var table = parseCSV(raw);
    if (table.length < 2) {
      toast('The CSV needs a header row and at least one student row.', 'error');
      return;
    }
    state.headers = table[0].map(function (header) { return String(header).trim(); });
    state.rows = table.slice(1);
    autoMap();
    state.subjectCols = state.headers.map(function (header, index) {
      var code = String(header).trim();
      return /^\d{2,4}$/.test(code) ? { index: index, code: code, checked: true } : null;
    }).filter(Boolean);
    renderMapping();
    state.generated = '';
    codeOut.textContent = 'Press “Generate results” to build the JS block.';
    copyBtn.disabled = true;
    downloadBtn.disabled = true;
    preview();
    window.Portal.refreshIcons();
  }

  function loadSample() {
    CSV_INPUT.value = SAMPLE_CSV;
    parseAndPreview();
  }

  function downloadSample() {
    download('results-sample.csv', '\uFEFF' + SAMPLE_CSV, 'text/csv;charset=utf-8');
    toast('Sample CSV downloaded', 'success');
  }

  function bind() {
    if (examTarget) {
      examTarget.innerHTML = (DATA.exams || []).map(function (exam) {
        return '<option value="' + esc(exam.id) + '">' + esc(exam.name + ' ' + exam.year) + '</option>';
      }).join('');
      examTarget.addEventListener('change', function () {
        if (state.rows.length) preview();
      });
    }
    parseBtn.addEventListener('click', parseAndPreview);
    document.getElementById('loadSample').addEventListener('click', loadSample);
    document.getElementById('downloadSample').addEventListener('click', downloadSample);
    generateBtn.addEventListener('click', generate);
    copyBtn.addEventListener('click', copyOutput);
    downloadBtn.addEventListener('click', function () {
      if (state.generated) download('results-fragment.js', '/* Paste inside window.EXAM_DATA in results.js */\n' + state.generated + '\n', 'text/javascript;charset=utf-8');
    });

    csvFile.addEventListener('change', function () {
      var file = csvFile.files && csvFile.files[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        toast('Please keep the CSV under 2 MB.', 'error');
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        CSV_INPUT.value = String(reader.result || '');
        parseAndPreview();
        toast('CSV read locally — nothing was uploaded', 'info');
      };
      reader.onerror = function () { toast('Could not read that file.', 'error'); };
      reader.readAsText(file);
    });

    mappingGrid.addEventListener('change', function (event) {
      var select = event.target.closest('[data-map]');
      if (!select) return;
      var key = select.getAttribute('data-map');
      state.mapping[key] = select.value === '' ? '' : Number(select.value);
      if (state.rows.length) preview();
    });

    subjectMap.addEventListener('change', function () {
      if (state.rows.length) preview();
    });
  }

  function init() {
    bind();
    window.Portal.refreshIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
