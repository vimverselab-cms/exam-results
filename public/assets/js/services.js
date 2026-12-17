/* ==========================================================================
   services.js — re-scrutiny / certificate / transcript requests
   --------------------------------------------------------------------------
   Everything stays in the browser. On submit the form builds a reference ID,
   opens a pre-filled WhatsApp message and stores a short local history.
   Payment is manual; no gateway, no card fields, no uploads.
   ========================================================================== */

(function () {
  'use strict';

  var form = document.getElementById('serviceForm');
  if (!form) return;

  var CONFIG = window.CONFIG;
  var savedKey = (CONFIG.storageKeys || {}).student || 'er.student.v1';
  var historyKey = (CONFIG.storageKeys || {}).history || 'er.requests.v1';

  var svcExam = document.getElementById('svcExam');
  var svcRoll = document.getElementById('svcRoll');
  var svcReg = document.getElementById('svcReg');
  var svcName = document.getElementById('svcName');
  var svcPhone = document.getElementById('svcPhone');
  var svcAddress = document.getElementById('svcAddress');
  var subjectGroup = document.getElementById('subjectGroup');
  var subjectPicker = document.getElementById('subjectPicker');
  var subjectHelp = document.getElementById('subjectHelp');
  var certType = document.getElementById('certType');
  var certCopies = document.getElementById('certCopies');
  var transcriptPurpose = document.getElementById('transcriptPurpose');
  var transcriptCopies = document.getElementById('transcriptCopies');
  var payMethod = document.getElementById('payMethod');
  var trxId = document.getElementById('trxId');
  var addressField = document.getElementById('addressField');
  var errorBox = document.getElementById('formError');
  var submitBtn = document.getElementById('submitRequest');
  var submitFee = document.getElementById('submitFee');
  var formTitle = document.getElementById('formTitle');
  var stepNumber = document.getElementById('stepNumber');
  var serviceFeeChip = document.getElementById('serviceFeeChip');
  var matchBanner = document.getElementById('matchBanner');
  var matchText = document.getElementById('matchText');
  var savedBanner = document.getElementById('savedBanner');
  var summaryService = document.getElementById('summaryService');
  var summaryBasis = document.getElementById('summaryBasis');
  var summaryBasisLabel = document.getElementById('summaryBasisLabel');
  var summaryDelivery = document.getElementById('summaryDelivery');
  var summaryTotal = document.getElementById('summaryTotal');
  var summaryPayBox = document.getElementById('summaryPayBox');
  var payDetailsBox = document.getElementById('payDetailsBox');
  var courierNote = document.getElementById('courierNote');
  var summaryCard = document.getElementById('summaryCard');
  var successPanel = document.getElementById('successPanel');
  var successRef = document.getElementById('successRef');
  var openWaAgain = document.getElementById('openWaAgain');
  var subjectCount = document.getElementById('subjectCount');
  var subjectFeeLine = document.getElementById('subjectFeeLine');
  var historyList = document.getElementById('historyList');
  var saveDetails = document.getElementById('saveDetails');

  var state = {
    type: 'rescrutiny',
    selected: [],
    match: null,
    lastMessage: ''
  };

  function t(key, vars) { return window.Portal.t(key, vars); }
  function esc(value) { return window.Portal.esc(value); }
  function money(value) { return window.Portal.money(value); }
  function lang() { return window.Portal.lang(); }
  function digits(value) { return window.Portal.normalizeDigits(value).replace(/[\s-]/g, ''); }

  function exam() { return window.Grading.examById(svcExam.value); }

  function copyText(value, successKey) {
    var done = function () { window.Portal.toast(t(successKey || 'sp.copied'), 'success'); };
    var fallback = function () {
      try {
        var area = document.createElement('textarea');
        area.value = value;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        done();
      } catch (e) {
        window.Portal.toast(t('sp.copyFail'), 'error');
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  /* --------------------------------------------------------------- subjects */
  function feePerSubject() {
    return Number((CONFIG.fees || {}).rescrutinyPerSubject) || 0;
  }

  function subjectsForGroup() {
    return window.Grading.subjectsFor(subjectGroup.value);
  }

  function renderSubjects(clear) {
    if (!subjectPicker) return;
    var list = subjectsForGroup();
    if (clear) state.selected = [];
    state.selected = state.selected.filter(function (code) {
      return list.some(function (subject) { return subject.code === code; });
    });

    subjectPicker.innerHTML = list.map(function (subject) {
      var name = lang() === 'bn' && subject.nameBn ? subject.nameBn : subject.name;
      var checked = state.selected.indexOf(subject.code) !== -1 ? ' checked' : '';
      return '<label class="subject-option">' +
        '<span><input type="checkbox" value="' + esc(subject.code) + '"' + checked + '>' +
          '<span><span class="font-semibold">' + esc(name) + '</span><span class="subj-code">' + esc(subject.code) + ' · ' + subject.full + '</span></span>' +
        '</span>' +
        '<span class="subj-fee">' + money(feePerSubject()) + '</span>' +
      '</label>';
    }).join('');

    if (subjectHelp) {
      subjectHelp.textContent = t('sp.subjectsHelp', { fee: window.Portal.number(feePerSubject()) });
    }
    updateTotals();
  }

  /* ------------------------------------------------------------------- fees */
  function copiesFor(type) {
    var input = type === 'certificate' ? certCopies : transcriptCopies;
    var value = Number(input && input.value);
    if (isNaN(value)) value = 1;
    return Math.max(1, Math.min(5, Math.round(value)));
  }

  function totalFee() {
    if (state.type === 'rescrutiny') return state.selected.length * feePerSubject();
    if (state.type === 'certificate') return copiesFor('certificate') * (Number(CONFIG.fees.certificate) || 0);
    return copiesFor('transcript') * (Number(CONFIG.fees.transcript) || 0);
  }

  function deliveryValue() {
    var checked = form.querySelector('input[name="delivery"]:checked');
    return checked ? checked.value : 'collect';
  }

  function paymentDetailsHTML(compact) {
    var method = payMethod.value;
    var pay = CONFIG.payment || {};
    var fee = totalFee();
    var rows = '';

    if (method === 'bank') {
      var bank = pay.bank || {};
      rows += '<div class="pay-row"><span>' + esc(t('sp.bankName')) + '</span><strong>' + esc(bank.name || '—') + '</strong></div>';
      rows += '<div class="pay-row"><span>' + esc(t('sp.accountName')) + '</span><strong>' + esc(bank.account || '—') + '</strong></div>';
      rows += '<div class="pay-row"><span>' + esc(t('sp.accountNo')) + '</span><strong class="num">' + esc(bank.number || '—') + '</strong></div>';
      rows += '<div class="pay-row"><span>' + esc(t('sp.routing')) + '</span><strong class="num">' + esc(bank.routing || '—') + '</strong></div>';
    } else {
      var entry = pay[method] || {};
      var label = method === 'bkash' ? 'bKash' : method === 'nagad' ? 'Nagad' : 'Rocket';
      rows += '<div class="pay-row"><span>' + esc(label) + ' · ' + esc(t('sp.personal')) + '</span><strong class="num">' + esc(entry.number || '—') + '</strong></div>';
      if (!compact) {
        rows += '<div class="pay-row"><span>' + esc(t('sp.amount')) + '</span><strong class="num">' + money(fee) + '</strong></div>';
      }
    }

    var copyValue = method === 'bank' ? ((pay.bank || {}).number || '') : (((pay[method] || {}).number) || '');
    return '<p class="pay-box-title"><i data-lucide="wallet"></i><span>' + esc(t('sp.payTo')) + '</span></p>' +
      rows +
      '<button type="button" class="link-btn mt-2" data-copy-pay="' + esc(copyValue) + '"><i data-lucide="copy"></i><span>' + esc(t('sp.copyNumber')) + '</span></button>';
  }

  function serviceLabel(type) {
    return t('service.' + type);
  }

  function updateTotals() {
    var fee = totalFee();
    var basisLabel = state.type === 'rescrutiny' ? t('sp.papers') : t('sp.copiesWord');
    var basisValue = state.type === 'rescrutiny' ? String(state.selected.length) : String(copiesFor(state.type));

    if (summaryService) summaryService.textContent = serviceLabel(state.type);
    if (summaryBasis) summaryBasis.textContent = basisValue;
    if (summaryBasisLabel) summaryBasisLabel.textContent = basisLabel;
    if (summaryTotal) summaryTotal.textContent = money(fee);
    if (submitFee) submitFee.textContent = money(fee);
    if (subjectCount) subjectCount.textContent = state.selected.length + ' / ' + subjectsForGroup().length;
    if (subjectFeeLine) subjectFeeLine.textContent = money(state.selected.length * feePerSubject());
    if (serviceFeeChip) {
      serviceFeeChip.textContent = money(state.type === 'rescrutiny' ? feePerSubject() : (state.type === 'certificate' ? CONFIG.fees.certificate : CONFIG.fees.transcript)) +
        ' / ' + (state.type === 'rescrutiny' ? t('sp.perSubject') : t('sp.perCopy'));
    }
    if (summaryDelivery) {
      summaryDelivery.textContent = deliveryValue() === 'courier' ? t('sp.courier') : t('sp.collect');
    }
    if (courierNote) courierNote.hidden = deliveryValue() !== 'courier';
    if (summaryPayBox) summaryPayBox.innerHTML = paymentDetailsHTML(true);
    if (payDetailsBox) payDetailsBox.innerHTML = paymentDetailsHTML(false);
    window.Portal.refreshIcons();
  }

  /* -------------------------------------------------------------- match data */
  function hideMatch() {
    if (matchBanner) matchBanner.hidden = true;
    state.match = null;
  }

  function showMatch(message, warning) {
    if (!matchBanner) return;
    matchBanner.hidden = false;
    matchBanner.classList.toggle('is-warning', !!warning);
    if (matchText) matchText.textContent = message;
  }

  function matchStudent() {
    if (!svcRoll || !svcReg) return;
    var roll = digits(svcRoll.value);
    var reg = digits(svcReg.value);
    if (!/^\d{6}$/.test(roll) || !/^\d{8}$/.test(reg)) {
      hideMatch();
      return;
    }
    var found = window.Grading.findResult(svcExam.value, roll, reg);
    if (!found) {
      state.match = null;
      showMatch(t('sp.matchNone'), true);
      return;
    }
    state.match = found;
    if (!svcName.value.trim() || svcName.getAttribute('data-auto') === '1') {
      svcName.value = found.name;
      svcName.setAttribute('data-auto', '1');
    }
    if (subjectGroup.value !== found.group) {
      subjectGroup.value = found.group;
      renderSubjects(true);
    }
    showMatch(t('sp.matchOk', { name: found.name, group: t('group.' + found.group) }), false);
  }

  var matchTimer = null;
  function scheduleMatch() {
    window.clearTimeout(matchTimer);
    matchTimer = window.setTimeout(matchStudent, 320);
  }

  /* --------------------------------------------------------------- service UI */
  var TYPES = ['rescrutiny', 'certificate', 'transcript'];

  function setType(type, updateHash) {
    if (TYPES.indexOf(type) === -1) type = 'rescrutiny';
    state.type = type;
    document.querySelectorAll('[data-service-tab]').forEach(function (tab) {
      var active = tab.getAttribute('data-service-tab') === type;
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });
    document.querySelectorAll('[data-service-panel]').forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-service-panel') !== type;
    });
    if (formTitle) formTitle.textContent = serviceLabel(type);
    if (stepNumber) stepNumber.textContent = '0' + (TYPES.indexOf(type) + 1);
    if (updateHash !== false) {
      try { history.replaceState(null, '', '#' + type); } catch (e) { window.location.hash = type; }
    }
    hideError();
    updateTotals();
  }

  function hideError() {
    if (!errorBox) return;
    errorBox.hidden = true;
    errorBox.innerHTML = '';
    form.querySelectorAll('[aria-invalid="true"]').forEach(function (el) {
      el.removeAttribute('aria-invalid');
    });
  }

  function showError(errors) {
    if (!errorBox) return;
    errorBox.hidden = false;
    errorBox.innerHTML = '<i data-lucide="alert-triangle"></i><div><strong>' + esc(t('sp.fix')) + '</strong><br>' +
      errors.map(function (error) { return esc(error.message); }).join('<br>') + '</div>';
    window.Portal.refreshIcons();
    errors.forEach(function (error) {
      if (error.field) error.field.setAttribute('aria-invalid', 'true');
    });
    errorBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (errors[0] && errors[0].field) {
      window.setTimeout(function () { errors[0].field.focus({ preventScroll: true }); }, 260);
    }
  }

  function validate() {
    var errors = [];
    var phone = digits(svcPhone.value);
    var roll = digits(svcRoll.value);
    var reg = digits(svcReg.value);
    var name = svcName.value.trim();
    var trx = trxId.value.trim();

    if (!svcExam.value) errors.push({ message: t('error.exam'), field: svcExam });
    if (!/^\d{6}$/.test(roll)) errors.push({ message: t('error.roll'), field: svcRoll });
    if (!/^\d{8}$/.test(reg)) errors.push({ message: t('error.reg'), field: svcReg });
    if (name.length < 2) errors.push({ message: t('err.name'), field: svcName });
    if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(phone)) errors.push({ message: t('err.phone'), field: svcPhone });
    if (state.type === 'rescrutiny' && !state.selected.length) errors.push({ message: t('err.subjects'), field: subjectPicker });
    if (state.type !== 'rescrutiny') {
      var copyInput = state.type === 'certificate' ? certCopies : transcriptCopies;
      var copyValue = Number(copyInput.value);
      if (isNaN(copyValue) || copyValue < 1 || copyValue > 5) errors.push({ message: t('err.copies'), field: copyInput });
    }
    if (deliveryValue() === 'courier' && svcAddress.value.trim().length < 8) {
      errors.push({ message: t('err.address'), field: svcAddress });
    }
    if (!/^[A-Za-z0-9][A-Za-z0-9\-\/]{4,29}$/.test(trx)) {
      errors.push({ message: t('err.trx'), field: trxId });
    }
    return errors;
  }

  function chosenText(select) {
    if (!select) return '';
    var option = select.options[select.selectedIndex];
    return option ? option.textContent.trim() : select.value;
  }

  function buildMessage(ref) {
    var type = state.type;
    var examRow = exam();
    var name = svcName.value.trim();
    var roll = digits(svcRoll.value);
    var reg = digits(svcReg.value);
    var phone = digits(svcPhone.value);
    var fee = totalFee();
    var header = type === 'rescrutiny' ? '📄 RE-SCRUTINY REQUEST' :
      type === 'certificate' ? '📄 CERTIFICATE REQUEST' : '📄 TRANSCRIPT REQUEST';
    var lines = [];
    lines.push(header + ' — Ref: ' + ref, '');
    lines.push('👤 Name: ' + name);
    lines.push('🧾 Exam: ' + (examRow ? window.Portal.examLabel(examRow) : svcExam.value));
    lines.push('🔢 Roll: ' + roll + ' · Reg: ' + reg);
    lines.push('📞 Phone: ' + phone);

    if (type === 'rescrutiny') {
      var picked = subjectsForGroup().filter(function (subject) {
        return state.selected.indexOf(subject.code) !== -1;
      });
      var subjectLine = picked.map(function (subject) {
        var subjectName = lang() === 'bn' && subject.nameBn ? subject.nameBn : subject.name;
        return subjectName + ' (' + subject.code + ')';
      }).join(', ');
      lines.push('📚 Subjects: ' + subjectLine);
    } else if (type === 'certificate') {
      lines.push('📜 Type: ' + chosenText(certType) + ' · Copies: ' + copiesFor(type));
    } else {
      lines.push('🎓 Purpose: ' + chosenText(transcriptPurpose) + ' · Copies: ' + copiesFor(type));
    }

    lines.push('🚚 Delivery: ' + (deliveryValue() === 'courier' ? 'Courier · ' + svcAddress.value.trim() : 'Collect from office'));
    lines.push('💰 Fee: ' + money(fee));
    lines.push('💳 Paid via ' + chosenText(payMethod) + ' · TrxID: ' + trxId.value.trim());
    lines.push('Time: ' + window.Portal.formatDateTime(new Date()));

    var message = lines.join('\n');

    /* Keep wa.me links comfortably under ~1,800 characters. */
    if (message.length > 1780 && type === 'rescrutiny') {
      var codes = state.selected.join(', ');
      message = message.replace(/📚 Subjects: .*/, '📚 Subjects: ' + codes);
    }
    if (message.length > 1780) {
      message = message.replace(/🚚 Delivery: [^\n]*/, '🚚 Delivery: Courier (address shared in chat)');
    }
    if (message.length > 1780) {
      var cut = message.lastIndexOf('\n', 1760);
      message = message.slice(0, cut > 0 ? cut : 1760) + '\n…';
    }
    return message;
  }

  function historyRows() {
    var rows = window.Portal.readJSON(historyKey, []);
    return Array.isArray(rows) ? rows.slice(0, 20) : [];
  }

  function renderHistory() {
    if (!historyList) return;
    var rows = historyRows();
    if (!rows.length) {
      historyList.innerHTML = '<p class="text-[11.5px] leading-relaxed text-muted">' + esc(t('sp.historyEmpty')) + '</p>';
      return;
    }
    historyList.innerHTML = rows.map(function (row) {
      if (!row || !row.ref) return '';
      return '<div class="req-row">' +
        '<span class="req-dot"></span>' +
        '<div class="req-main"><strong>' + esc(serviceLabel(row.type || 'rescrutiny')) + ' · ' + esc(row.name || '') + '</strong>' +
          '<span><span class="num">' + esc(row.ref) + '</span> · ' + esc(window.Portal.formatDateTime(row.at)) + '</span></div>' +
        '<span class="req-amount">' + money(row.fee || 0) + '</span>' +
      '</div>';
    }).join('');
    window.Portal.refreshIcons();
  }

  function saveDetailsIfNeeded() {
    if (!saveDetails || !saveDetails.checked) return;
    window.Portal.writeJSON(savedKey, {
      examId: svcExam.value,
      roll: digits(svcRoll.value),
      reg: digits(svcReg.value),
      name: svcName.value.trim(),
      phone: digits(svcPhone.value),
      address: svcAddress.value.trim(),
      delivery: deliveryValue(),
      payMethod: payMethod.value,
      savedAt: new Date().toISOString()
    });
    window.Portal.toast(t('sp.savedToast'), 'success');
  }

  function loadSaved() {
    var saved = window.Portal.readJSON(savedKey, null);
    if (!saved || typeof saved !== 'object') return;
    if (saved.examId) {
      var option = Array.prototype.filter.call(svcExam.options, function (item) { return item.value === saved.examId; })[0];
      if (option) svcExam.value = saved.examId;
    }
    if (saved.roll) svcRoll.value = saved.roll;
    if (saved.reg) svcReg.value = saved.reg;
    if (saved.name) { svcName.value = saved.name; svcName.removeAttribute('data-auto'); }
    if (saved.phone) svcPhone.value = saved.phone;
    if (saved.address) svcAddress.value = saved.address;
    if (saved.delivery === 'courier') {
      var courier = form.querySelector('input[name="delivery"][value="courier"]');
      if (courier) courier.checked = true;
    }
    if (saved.payMethod && payMethod) payMethod.value = saved.payMethod;
    if (savedBanner) savedBanner.hidden = false;
    toggleAddress();
  }

  function prefillFromQuery() {
    var params = new URLSearchParams(window.location.search);
    var examId = params.get('exam');
    var type = params.get('type') || window.location.hash.replace('#', '');
    if (examId) {
      var option = Array.prototype.filter.call(svcExam.options, function (item) { return item.value === examId; })[0];
      if (option) svcExam.value = examId;
    }
    if (params.get('roll')) svcRoll.value = params.get('roll');
    if (params.get('reg')) svcReg.value = params.get('reg');
    if (params.get('name')) { svcName.value = params.get('name'); svcName.removeAttribute('data-auto'); }
    if (TYPES.indexOf(type) !== -1) setType(type, false);
  }

  function toggleAddress() {
    if (!addressField) return;
    addressField.hidden = deliveryValue() !== 'courier';
  }

  function resetForNext() {
    var layout = document.querySelector('.service-layout');
    if (layout) layout.classList.remove('is-success');
    form.hidden = false;
    if (summaryCard) summaryCard.hidden = false;
    if (successPanel) {
      successPanel.hidden = true;
      successPanel.classList.remove('is-visible');
    }
    trxId.value = '';
    state.selected = [];
    renderSubjects(true);
    hideError();
    updateTotals();
    window.Portal.refreshIcons();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function showSuccess(ref, link) {
    var layout = document.querySelector('.service-layout');
    if (layout) layout.classList.add('is-success');
    form.hidden = true;
    if (summaryCard) summaryCard.hidden = true;
    if (successPanel) {
      successPanel.hidden = false;
      successPanel.classList.add('is-visible');
      successPanel.setAttribute('tabindex', '-1');
    }
    if (successRef) successRef.textContent = ref;
    if (openWaAgain) openWaAgain.setAttribute('href', link);
    state.lastMessage = link;
    window.Portal.refreshIcons();
    if (successPanel) {
      successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(function () { successPanel.focus({ preventScroll: true }); }, 300);
    }
  }

  function onSubmit(event) {
    event.preventDefault();
    var errors = validate();
    if (errors.length) {
      showError(errors);
      return;
    }

    var ref = window.Portal.referenceId(CONFIG.refPrefix || 'ER');
    var message = buildMessage(ref);
    var link = window.Portal.waLink(message);

    window.Portal.writeJSON(historyKey, [{
      ref: ref,
      type: state.type,
      name: svcName.value.trim(),
      fee: totalFee(),
      at: new Date().toISOString(),
      examId: svcExam.value,
      roll: digits(svcRoll.value)
    }].concat(historyRows()).slice(0, 20));

    saveDetailsIfNeeded();
    renderHistory();
    showSuccess(ref, link);
    window.Portal.openExternal(link);
  }

  function bind() {
    document.querySelectorAll('[data-service-tab]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        setType(tab.getAttribute('data-service-tab'));
      });
      tab.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        var index = TYPES.indexOf(tab.getAttribute('data-service-tab'));
        var next = event.key === 'ArrowRight' ? (index + 1) % TYPES.length : (index - 1 + TYPES.length) % TYPES.length;
        var button = document.querySelector('[data-service-tab="' + TYPES[next] + '"]');
        if (button) {
          setType(TYPES[next]);
          button.focus();
        }
      });
    });

    if (subjectGroup) {
      subjectGroup.addEventListener('change', function () {
        renderSubjects(true);
        hideMatch();
        matchStudent();
      });
    }
    if (subjectPicker) {
      subjectPicker.addEventListener('change', function (event) {
        var input = event.target.closest('input[type="checkbox"]');
        if (!input) return;
        var code = input.value;
        if (input.checked) {
          if (state.selected.indexOf(code) === -1) state.selected.push(code);
        } else {
          state.selected = state.selected.filter(function (item) { return item !== code; });
        }
        updateTotals();
      });
    }

    if (svcExam) {
      svcExam.addEventListener('change', function () {
        state.selected = [];
        renderSubjects(true);
        hideMatch();
        scheduleMatch();
      });
    }
    [svcRoll, svcReg].forEach(function (input) {
      if (!input) return;
      input.addEventListener('input', function () {
        scheduleMatch();
      });
    });
    if (svcName) {
      svcName.addEventListener('input', function () { svcName.removeAttribute('data-auto'); });
    }
    [certCopies, transcriptCopies].forEach(function (input) {
      if (input) input.addEventListener('input', updateTotals);
    });
    if (payMethod) payMethod.addEventListener('change', updateTotals);
    form.querySelectorAll('input[name="delivery"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        toggleAddress();
        updateTotals();
      });
    });
    form.addEventListener('input', function (event) {
      if (event.target.closest('#formError')) return;
      hideError();
    });
    form.addEventListener('submit', onSubmit);

    if (openWaAgain) {
      openWaAgain.addEventListener('click', function (event) {
        if (!state.lastMessage) return;
        event.preventDefault();
        window.Portal.openExternal(state.lastMessage);
      });
    }
    var continueBtn = document.getElementById('continueBtn');
    if (continueBtn) continueBtn.addEventListener('click', resetForNext);

    var clearSavedBtn = document.getElementById('clearSavedBtn');
    if (clearSavedBtn) {
      clearSavedBtn.addEventListener('click', function () {
        window.Portal.storageRemove(savedKey);
        if (savedBanner) savedBanner.hidden = true;
        window.Portal.toast(t('sp.clearedSaved'), 'info');
      });
    }

    var clearHistoryBtn = document.getElementById('clearHistoryBtn');
    if (clearHistoryBtn) {
      clearHistoryBtn.addEventListener('click', function () {
        window.Portal.storageRemove(historyKey);
        renderHistory();
        window.Portal.toast(t('sp.historyCleared'), 'info');
      });
    }

    document.addEventListener('click', function (event) {
      var copyBtn = event.target.closest('[data-copy-pay]');
      if (copyBtn) {
        event.preventDefault();
        copyText(copyBtn.getAttribute('data-copy-pay'));
      }
    });

    document.addEventListener('portal:lang', function () {
      var examValue = svcExam.value;
      window.Portal.fillExamSelect(svcExam, true);
      if (examValue) svcExam.value = examValue;
      setType(state.type, false);
      renderSubjects(false);
      if (state.match) {
        showMatch(t('sp.matchOk', { name: state.match.name, group: t('group.' + state.match.group) }), false);
      } else if (matchBanner && !matchBanner.hidden) {
        showMatch(t('sp.matchNone'), true);
      }
      updateTotals();
      renderHistory();
    });
  }

  function init() {
    window.Portal.fillExamSelect(svcExam, true);
    loadSaved();
    prefillFromQuery();
    if (subjectGroup && state.match) subjectGroup.value = state.match.group;
    renderSubjects(false);
    var initial = window.location.hash.replace('#', '');
    setType(TYPES.indexOf(initial) !== -1 ? initial : state.type, false);
    toggleAddress();
    bind();
    renderHistory();
    updateTotals();
    scheduleMatch();
    window.Portal.refreshIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
