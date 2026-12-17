/* ==========================================================================
   app.js — shared engine for every page
   --------------------------------------------------------------------------
   Theme, language, navigation, config binding, search, stats, merit list,
   GPA calculator, accordions, countdown, reveals, parallax, toasts and the
   floating WhatsApp bubble. Page-specific logic lives in result.js,
   services.js and admin-tool.js.
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.EXAM_DATA || { exams: [], subjects: {}, grading: [], results: [] };
  var CONFIG = window.CONFIG || {};
  var hasDOM = typeof document !== 'undefined';

  /* ------------------------------------------------------------- language */
  var DICT = {
    en: {
      'skip': 'Skip to content',
      'brand.sub': 'EIIN {eiin} · Result Portal',
      'nav.results': 'Results',
      'nav.notices': 'Notices',
      'nav.services': 'Services',
      'nav.help': 'Help',
      'nav.check': 'Check result',
      'nav.menuOpen': 'Open menu',
      'nav.menuClose': 'Close menu',
      'nav.themeSwitch': 'Switch colour theme',
      'nav.langSwitch': 'Switch language',
      'nav.openWa': 'Chat on WhatsApp',
      'menu.eyebrow': 'Navigate',
      'menu.theme': 'Appearance',
      'menu.language': 'Language',
      'menu.wa': 'Ask on WhatsApp',
      'menu.call': 'Call the exam office',

      'hero.eyebrow': 'Academic session 2026 · Exam office',
      'hero.title1': 'Your result,',
      'hero.title2': 'official',
      'hero.title3': 'in seconds.',
      'hero.lede': 'Check your result with roll and registration number, see a subject-by-subject marksheet with GPA, and print a clean copy. No login, no app, no queue.',
      'proof.verified': 'Verified by the exam office',
      'proof.login': 'No login required',
      'proof.phone': 'Works on any phone',
      'hero.lastLabel': 'Last checked',
      'hero.lost': 'Lost your roll number?',
      'hero.lostLink': 'Get help',

      'search.live': 'Exam office · live',
      'search.title': 'Find your result',
      'search.sub': 'Choose the examination, then enter your roll and registration number.',
      'search.exam': 'Examination',
      'search.year': 'Year',
      'search.roll': 'Roll number',
      'search.reg': 'Registration number',
      'search.rollPh': 'e.g. 210101',
      'search.rollShort': 'Roll',
      'search.regShort': 'Reg',
      'search.regPh': 'e.g. 26041133',
      'search.captcha': 'Quick check',
      'search.captchaPh': 'Answer',
      'search.captchaRefresh': 'New sum',
      'search.submit': 'Check result',
      'search.regOnly': 'Search with registration number only',
      'search.withRoll': 'Search with roll and registration',
      'search.regOnlyNote': 'For students who have lost their roll number. We still match the registration number.',
      'search.secure': 'Not stored on a server',
      'search.printReady': 'Print-ready marksheet',
      'search.checking': 'Checking…',
      'search.captchaOpt': 'Not a security measure',
      'search.captchaHint': 'Stops simple bots. Not real security.',
      'search.captchaCalc': '{a} + {b} = ?',
      'search.captchaAria': 'Verification answer',

      'error.exam': 'Please select an examination.',
      'error.roll': 'Enter the 6-digit roll number.',
      'error.reg': 'Enter the 8-digit registration number.',
      'error.captcha': 'That answer is not right. Try the new sum.',

      'marquee.1': 'No login required',
      'marquee.2': 'Print-ready marksheet',
      'marquee.3': 'Notices on the same day',
      'marquee.4': 'Manually verified services',
      'marquee.5': 'Built for small screens',

      'notices.eyebrow': 'Notice board',
      'notices.title': 'Read this before you download.',
      'notices.copy': 'Latest announcements on result publication, the re-scrutiny window and certificates.',
      'notices.deadlineLabel': 'Re-scrutiny applications close in',
      'notices.deadlineMeta': 'Apply at the office or on WhatsApp. Send the transaction ID before the deadline.',
      'notices.deadlineBtn': 'Apply for re-scrutiny',
      'notices.foot': 'Every notice is also posted on the physical board outside the exam office.',
      'notices.all': 'View all notices',
      'notice.1.title': 'SSC and HSC test exam results published',
      'notice.1.desc': 'Both 2026 test exam results are live. Marksheets can be printed from the result page.',
      'notice.2.title': 'Re-scrutiny window: 15–21 November',
      'notice.2.desc': 'Applications are open for seven days from publication. {fee} per subject, paid manually.',
      'notice.3.title': 'Certificate and transcript counter open',
      'notice.3.desc': 'Collect testimonial, character certificate and transcript from 9:00 am – 4:00 pm.',
      'notice.4.title': 'HSC practical exam routine',
      'notice.4.desc': 'Group-wise practical schedule for science and business studies has been published.',
      'notice.5.title': 'Exam hall instructions for candidates',
      'notice.5.desc': 'Bring the admit card and a transparent water bottle. Digital watches are not allowed.',
      'wa.tip': 'Problem with your result?',
      'month.nov': 'Nov',
      'tag.new': 'New',
      'tag.pdf': 'PDF',
      'tag.services': 'Services',
      'tag.exam': 'Examination',
      'countdown.closed': 'Window closed',
      'countdown.days': 'd',
      'countdown.hours': 'h',
      'countdown.mins': 'm',

      'stats.eyebrow': 'This examination',
      'stats.title': 'The results, in numbers.',
      'stats.copy': 'A summary of every published record for the selected examination.',
      'stats.examinees': 'Examinees published',
      'stats.pass': 'Pass rate',
      'stats.gpa5': 'GPA 5.00',
      'stats.highest': 'Highest GPA',
      'stats.chartTitle': 'Pass rate by group',
      'stats.chartSub': 'Percentage of published candidates',
      'stats.chartFoot': 'Calculated from the published result set',
      'stats.published': 'Published {date}',
      'stats.showing': 'Showing',
      'stats.publishedChip': 'Published',
      'group.science': 'Science',
      'group.business': 'Business studies',
      'group.humanities': 'Humanities',

      'toppers.eyebrow': 'Merit list',
      'toppers.title': 'Names the office chose to publish.',
      'toppers.copy': 'Only students whose guardians gave written consent appear here. The full merit list is available at the exam office.',
      'toppers.note': 'Roll numbers are partly masked. The institution publishes no contact details.',
      'toppers.gpa': 'GPA',
      'toppers.empty': 'The merit list will appear when this examination is published.',
      'toppers.loading': 'Building the merit list…',

      'grading.eyebrow': 'Grading system',
      'grading.title': 'Marks to GPA, at a glance.',
      'grading.copy': 'A board-style grading scale. An F in any published subject means the result is failed.',
      'grading.range': 'Marks range',
      'grading.grade': 'Grade',
      'grading.point': 'Grade point',
      'grading.note': 'Remark',
      'grading.scaleNote': 'GPA is the average of the eight subject points. The optional (4th) subject adds only points above 2.',
      'grading.badge': '2026 scale',
      'grading.caption': 'Grading scale',
      'remark.outstanding': 'Outstanding',
      'remark.excellent': 'Excellent',
      'remark.verygood': 'Very good',
      'remark.good': 'Good',
      'remark.satisfactory': 'Satisfactory',
      'remark.pass': 'Pass',
      'remark.fail': 'Fail',
      'calc.title': 'GPA calculator',
      'calc.sub': 'Pick your grades — the result updates as you go.',
      'calc.group': 'Group',
      'calc.optional': 'Optional (4th) subject',
      'calc.none': 'None',
      'calc.result': 'Your GPA',
      'calc.note': 'An estimate only. The published marksheet is final.',
      'calc.reset': 'Reset',
      'calc.loading': 'Loading subjects…',
      'calc.resetToast': 'Calculator reset',

      'services.eyebrow': 'After the result',
      'services.title': 'What comes next.',
      'services.copy': 'Re-scrutiny, certificates and transcripts — apply here, pay manually, then send the transaction ID on WhatsApp.',
      'service.rescrutiny': 'Re-scrutiny',
      'service.rescrutinyDesc': 'A subject paper reviewed again by the exam committee, one subject at a time.',
      'service.certificate': 'Certificate',
      'service.certificateDesc': 'Testimonial, character certificate or school leaving certificate.',
      'service.transcript': 'Transcript',
      'service.transcriptDesc': 'An academic transcript with seal and signature, for higher study or work.',
      'service.fee': 'fee',
      'service.apply': 'Apply',
      'service.perSubject': 'subject',
      'service.perCopy': 'copy',

      'help.eyebrow': 'Help desk',
      'help.title': 'Stuck? A person will help.',
      'help.copy': 'Lost roll number, wrong information or a re-scrutiny deadline — talk to the exam office directly.',
      'help.hours': 'Office hours',
      'help.reply': 'Usually answered within one working day',
      'help.wa': 'Message the office',
      'faq.q1': 'I forgot my roll number. What now?',
      'faq.a1': 'Use “Search with registration number only” on the home page. If you have neither number, message the office with the student’s full name, class and guardian’s phone — the office will verify and send the roll number.',
      'faq.q2': 'The marksheet shows wrong information.',
      'faq.a2': 'Print it, highlight the mistake and submit it at the office within three working days, or send a photo on WhatsApp with your reference. There is no correction fee; a new marksheet usually takes 2–3 working days.',
      'faq.q3': 'When will I get the re-scrutiny result?',
      'faq.a3': 'Results are sent by SMS or WhatsApp within 7–10 working days of the application deadline. If a mark changes, a corrected marksheet is issued.',
      'faq.q4': 'Is a printout official?',
      'faq.a4': 'A printout is a personal copy. For a sealed, signed copy, apply for a certificate or transcript from the services page.',
      'faq.q5': 'Can anyone see my result?',
      'faq.a5': 'The institution publishes only approved fields — roll, registration, name and marks. You can ask the office to withhold a student’s result from public search.',
      'faq.q6': 'How do I pay the fee?',
      'faq.a6': 'Pay by bKash, Nagad, Rocket or bank, then enter the transaction ID in the form and send it on WhatsApp. Never share card numbers, PINs or passwords with anyone.',

      'cta.kicker': 'Notices on WhatsApp',
      'cta.title': 'Hear about results first.',
      'cta.copy': 'Get result publications, re-scrutiny deadlines and certificate updates on WhatsApp — no group spam.',
      'cta.btn': 'Join on WhatsApp',
      'cta.btn2': 'Read notices',
      'cta.stat1': 'Manual verification',
      'cta.stat2': 'Working-day reply',
      'cta.stat3': 'No online payment',

      'footer.about': 'Result publication, marksheets, certificates and guardian support — in one official portal for our school and college.',
      'footer.badge1': 'Official portal',
      'footer.badge2': 'Print-ready',
      'footer.badge3': 'Mobile first',
      'footer.results': 'Results',
      'footer.examResults': 'Exam results',
      'footer.noticeBoard': 'Notice board',
      'footer.grading': 'Grading system',
      'footer.gpaCalc': 'GPA calculator',
      'footer.services': 'Services',
      'footer.rescrutiny': 'Re-scrutiny',
      'footer.certificate': 'Certificate',
      'footer.transcript': 'Transcript',
      'footer.fees': 'Service fees',
      'footer.help': 'Help',
      'footer.faq': 'Common questions',
      'footer.officeHours': 'Office hours',
      'footer.privacy': 'Privacy',
      'footer.contact': 'Contact',
      'footer.hours': 'Office hours',
      'footer.step1': 'Enter roll and registration',
      'footer.step1d': 'Use the search card on the home page.',
      'footer.step2': 'Verify the marksheet',
      'footer.step2d': 'Check subject marks, grade and GPA.',
      'footer.step3': 'Apply if you need to',
      'footer.step3d': 'Re-scrutiny, certificate or transcript.',
      'footer.waTitle': 'Result notices on WhatsApp',
      'footer.waCopy': 'Hear about publication day without visiting the office.',
      'footer.waBtn': 'Open WhatsApp',
      'footer.copyright': '© {year} {institution}. All rights reserved.',
      'footer.policy': 'Policies',
      'footer.backTop': 'Back to top',
      'social.placeholder': 'Add this social link in config.js',
      'footer.chip1': 'bKash',
      'footer.chip2': 'Nagad',
      'footer.chip3': 'Rocket',
      'footer.chip4': 'Bank transfer',
      'footer.chip5': 'Manual verification',

      'sp.title': 'Your result is out. Now the paperwork.',
      'sp.copy': 'Re-scrutiny, certificates and transcripts — apply here, pay the fee manually, then send the transaction ID on WhatsApp. The office verifies every request by hand.',
      'sp.meta1': 'Manual verification',
      'sp.meta2': 'WhatsApp handoff',
      'sp.meta3': 'No card details',
      'sp.stepSub': 'Fill once, then send the prepared message on WhatsApp.',
      'sp.details': 'Student details',
      'sp.name': 'Student name',
      'sp.namePh': 'Full name as on the register',
      'sp.phone': 'Guardian / student phone',
      'sp.phoneHelp': 'A Bangladeshi mobile number, 11 digits.',
      'sp.matchHelp': 'If the roll and registration match a published result, the name and subjects fill in automatically.',
      'sp.serviceInfo': 'Service details',
      'sp.group': 'Group',
      'sp.subjectsCount': 'Selected papers',
      'sp.subjectsHelp': 'Select every paper you want re-checked. ৳{fee} per subject.',
      'sp.certType': 'Certificate type',
      'sp.certTestimonial': 'Testimonial',
      'sp.certCharacter': 'Character certificate',
      'sp.certTransfer': 'School leaving certificate',
      'sp.certDuplicate': 'Duplicate marksheet',
      'sp.copies': 'Number of copies',
      'sp.copiesHelp': 'Each copy is charged separately.',
      'sp.purpose': 'Purpose',
      'sp.purposeHigher': 'Higher study',
      'sp.purposeJob': 'Job application',
      'sp.purposeEmbassy': 'Embassy / visa',
      'sp.purposeOther': 'Other',
      'sp.delivery': 'Delivery',
      'sp.collect': 'Collect from office',
      'sp.collectSub': 'Uttara campus, during office hours',
      'sp.courier': 'Courier',
      'sp.courierSub': 'Anywhere in Bangladesh; courier charge paid on delivery',
      'sp.address': 'Courier address',
      'sp.addressPh': 'House, road, area, district, postcode',
      'sp.payment': 'Payment',
      'sp.payMethod': 'Paid via',
      'sp.payBank': 'Bank transfer',
      'sp.trx': 'Transaction ID',
      'sp.trxPh': 'e.g. 8N7A2K4L9Q',
      'sp.trxHelp': 'bKash / Nagad / Rocket TrxID or bank deposit slip number.',
      'sp.payNote': 'The office never asks for a card number, PIN, OTP or password. Pay only to the numbers in config.js.',
      'sp.save': 'Save these details for next time',
      'sp.saveHelp': 'Stored in this browser only. Nothing is sent to a server.',
      'sp.submit': 'Send request on WhatsApp',
      'sp.submitNote': 'Nothing is charged here and nothing is published. The request only reaches the office after you press send in WhatsApp.',
      'sp.terms': 'Terms',
      'sp.privacy': 'Privacy',
      'sp.refund': 'Refund policy',
      'sp.successTitle': 'Request created',
      'sp.successCopy': 'Send the prepared message on WhatsApp — the office only receives it after you press send.',
      'sp.refLabel': 'Reference',
      'sp.keepRef': 'Keep this reference for follow-up.',
      'sp.openWa': 'Open WhatsApp again',
      'sp.continue': 'Make another request',
      'sp.historyTitle': 'Requests from this browser',
      'sp.clearHistory': 'Clear history',
      'sp.summary': 'Request summary',
      'sp.summaryService': 'Service',
      'sp.summaryBasis': 'Papers',
      'sp.summaryDelivery': 'Delivery',
      'sp.courierNote': 'Courier charge paid to the delivery partner.',
      'sp.total': 'Payable now',
      'sp.summaryNote': 'Pay first, then submit this form with the transaction ID. The office checks the money manually before processing.',
      'sp.next': 'What happens next',
      'sp.next1': 'WhatsApp opens with your details. Press send.',
      'sp.next2': 'The office verifies the payment and replies with a date.',
      'sp.next3': 'Collect the paper from the office or receive it by courier.',
      'sp.processEyebrow': 'What happens next',
      'sp.processTitle': 'From form to sealed paper.',
      'sp.processCopy': 'A small office does this by hand. Keep your reference ID and transaction ID ready when you message us.',
      'sp.p1': 'Send on WhatsApp',
      'sp.p1d': 'Your details arrive as one tidy message. Nothing is uploaded to this site.',
      'sp.p2': 'Office verifies',
      'sp.p2d': 'The payment and result record are checked manually. Missing subjects or a wrong TrxID are flagged.',
      'sp.p3': 'Collect or courier',
      'sp.p3d': 'Re-scrutiny results arrive within 7–10 working days. Certificates take 2–3 working days.',
      'sp.savedBanner': 'Saved details from this browser were filled in.',
      'sp.clearSaved': 'Clear saved',
      'sp.matchOk': 'Record matched: {name} · {group}',
      'sp.matchNone': 'No published record matched these numbers. You can still apply — the office will verify.',
      'sp.perSubject': 'per subject',
      'sp.perCopy': 'per copy',
      'sp.papers': 'Papers',
      'sp.copiesWord': 'Copies',
      'sp.payTo': 'Send payment to',
      'sp.amount': 'Amount',
      'sp.copyNumber': 'Copy number',
      'sp.copied': 'Copied',
      'sp.copyFail': 'Could not copy. Please select the number manually.',
      'sp.accountName': 'Account name',
      'sp.accountNo': 'Account number',
      'sp.routing': 'Routing number',
      'sp.bankName': 'Bank',
      'sp.personal': 'Personal',
      'sp.fix': 'Please fix the following:',
      'sp.historyEmpty': 'No request has been sent from this browser yet.',
      'sp.historyCleared': 'Request history cleared',
      'sp.clearedSaved': 'Saved details cleared',
      'sp.savedToast': 'Details saved for next time',
      'err.name': 'Enter the student’s full name.',
      'err.phone': 'Enter a valid Bangladeshi mobile number (01XXXXXXXXX).',
      'err.subjects': 'Select at least one subject.',
      'err.trx': 'Enter the transaction ID from your payment.',
      'err.address': 'Enter the courier address.',
      'err.copies': 'Enter a number of copies between 1 and 5.',
      'policy.eyebrow': 'Policies',
      'policy.title': 'Transparency, in writing.',
      'policy.copy': 'How this result portal handles data, payments, refunds and delivery. Written for guardians and students.',
      'policy.updated': 'Last updated',
      'policy.updatedDate': '14 November 2026',
      'policy.privacy': 'Privacy',
      'policy.terms': 'Terms',
      'policy.refund': 'Refund',
      'policy.delivery': 'Delivery',
      'policy.note': 'A plain-language Bangla explanation of any section is available at the exam office.',
      'policy.needHelp': 'Need a copy or a correction?',
      'policy.needHelpCopy': 'Message the exam office with the roll number and a guardian’s phone. We will verify and reply within one working day.',
      'policy.contact': 'Contact the exam office',
      'policy.tabsAria': 'Policy sections',
      'result.title': 'Marksheet',
      'result.print': 'Print / Save PDF',
      'result.printShort': 'Print',
      'result.copy': 'Copy share link',
      'result.rescrutiny': 'Re-scrutiny',
      'result.crumbHome': 'Home',
      'result.crumbResult': 'Result',
      'result.loading': 'Verifying the record…',
      'result.actionsNote': 'This copy is for personal use. For a sealed official copy, apply for a certificate.',
      'result.notFoundTitle': 'No result found for this information',
      'result.notFoundCopy': 'Check the following, then try again.',
      'result.tip1': 'The examination and year are correct.',
      'result.tip2': 'Roll is 6 digits and registration is 8 digits.',
      'result.tip3': 'A result can take up to 24 hours after publication.',
      'result.tryAgain': 'Search again',
      'result.askWa': 'Ask on WhatsApp',
      'result.anotherTitle': 'Check another result',
      'result.afterTitle': 'Disagree with a mark?',
      'result.afterCopy': 'A re-scrutiny application can be made within seven days of publication. The fee is paid manually at the office.',
      'result.afterBtn': 'Apply for re-scrutiny',
      'result.recentTitle': 'Recently checked',
      'result.recentEmpty': 'No result has been checked in this browser yet.',
      'result.copied': 'Share link copied',
      'result.copyFail': 'Could not copy. Select the address bar instead.',
      'result.invalid': 'The link is missing the roll or registration number.',
      'result.invalidReg': 'This link is missing the registration number. Ask the student for the 8-digit registration number.',

      'sheet.title': 'Marksheet',
      'sheet.subtitle': 'Academic transcript',
      'sheet.verified': 'Verified record',
      'sheet.verifiedSub': 'Published by the exam office',
      'sheet.signature': 'Signature',
      'sheet.name': 'Student name',
      'sheet.father': 'Father’s name',
      'sheet.mother': 'Mother’s name',
      'sheet.roll': 'Roll number',
      'sheet.reg': 'Registration no.',
      'sheet.group': 'Group',
      'sheet.dob': 'Date of birth',
      'sheet.session': 'Session',
      'sheet.code': 'Code',
      'sheet.subject': 'Subject',
      'sheet.full': 'Full',
      'sheet.obtained': 'Obtained',
      'sheet.grade': 'Grade',
      'sheet.point': 'Point',
      'sheet.total': 'Total',
      'sheet.optional': 'Optional',
      'sheet.totalMarks': 'Total marks',
      'sheet.gpa': 'GPA',
      'sheet.withoutOptional': 'Without optional',
      'sheet.position': 'Merit position',
      'sheet.passed': 'Passed',
      'sheet.failed': 'Failed',
      'sheet.principal': 'Principal',
      'sheet.controller': 'Controller of exams',
      'sheet.classTeacher': 'Class teacher',
      'sheet.note': 'Generated from the institution’s own result database. Any overwriting or alteration makes this document void. Keep your roll and registration number private.',
      'sheet.printFooter': '{institution} · Exam office · Published {date}',
    },
    bn: {
      'skip': 'মূল কনটেন্টে যান',
      'brand.sub': 'ইআইআইএন {eiin} · রেজাল্ট পোর্টাল',
      'nav.results': 'ফলাফল',
      'nav.notices': 'নোটিশ',
      'nav.services': 'সেবা',
      'nav.help': 'সহায়তা',
      'nav.check': 'ফলাফল দেখুন',
      'nav.menuOpen': 'মেনু খুলুন',
      'nav.menuClose': 'মেনু বন্ধ করুন',
      'nav.themeSwitch': 'থিম বদলান',
      'nav.langSwitch': 'ভাষা বদলান',
      'nav.openWa': 'হোয়াটসঅ্যাপে কথা বলুন',
      'menu.eyebrow': 'মেনু',
      'menu.theme': 'অ্যাপিয়ারেন্স',
      'menu.language': 'ভাষা',
      'menu.wa': 'হোয়াটসঅ্যাপে জিজ্ঞাসা',
      'menu.call': 'পরীক্ষা অফিসে কল করুন',

      'hero.eyebrow': 'শিক্ষাবর্ষ ২০২৬ · পরীক্ষা অফিস',
      'hero.title1': 'আপনার ফলাফল,',
      'hero.title2': 'অফিসিয়াল',
      'hero.title3': 'কয়েক সেকেন্ডে।',
      'hero.lede': 'রোল ও রেজিস্ট্রেশন নম্বর দিয়ে ফলাফল দেখুন, বিষয়ভিত্তিক মার্ক ও জিপিএসহ পূর্ণ মার্কশিট দেখুন, আর পরিষ্কার প্রিন্ট নিন। লগইন নেই, অ্যাপ নেই, লাইনে দাঁড়ানো নেই।',
      'proof.verified': 'পরীক্ষা অফিসে যাচাইকৃত',
      'proof.login': 'লগইন লাগবে না',
      'proof.phone': 'যেকোনো ফোনে চলে',
      'hero.lastLabel': 'সর্বশেষ দেখা',
      'hero.lost': 'রোল নম্বর হারিয়েছেন?',
      'hero.lostLink': 'সহায়তা নিন',

      'search.live': 'পরীক্ষা অফিস · লাইভ',
      'search.title': 'ফলাফল খুঁজুন',
      'search.sub': 'পরীক্ষা বেছে নিয়ে রোল ও রেজিস্ট্রেশন নম্বর দিন।',
      'search.exam': 'পরীক্ষা',
      'search.year': 'বছর',
      'search.roll': 'রোল নম্বর',
      'search.reg': 'রেজিস্ট্রেশন নম্বর',
      'search.rollPh': 'যেমন 210101',
      'search.rollShort': 'রোল',
      'search.regShort': 'রেজি.',
      'search.regPh': 'যেমন 26041133',
      'search.captcha': 'যাচাই',
      'search.captchaPh': 'উত্তর',
      'search.captchaRefresh': 'নতুন অঙ্ক',
      'search.submit': 'ফলাফল দেখুন',
      'search.regOnly': 'শুধু রেজিস্ট্রেশন নম্বর দিয়ে খুঁজুন',
      'search.withRoll': 'রোল ও রেজিস্ট্রেশন দিয়ে খুঁজুন',
      'search.regOnlyNote': 'যাদের রোল নম্বর হারিয়ে গেছে তাদের জন্য। রেজিস্ট্রেশন নম্বর দিয়েও ফলাফল মিলিয়ে দেওয়া হবে।',
      'search.secure': 'সার্ভারে সংরক্ষণ হয় না',
      'search.printReady': 'প্রিন্ট-রেডি মার্কশিট',
      'search.checking': 'দেখা হচ্ছে…',
      'search.captchaOpt': 'এটি নিরাপত্তা ব্যবস্থা নয়',
      'search.captchaHint': 'সহজ বট ঠেকায়। আসল নিরাপত্তা নয়।',
      'search.captchaCalc': '{a} + {b} = ?',
      'search.captchaAria': 'যাচাইয়ের উত্তর',

      'error.exam': 'একটি পরীক্ষা নির্বাচন করুন।',
      'error.roll': '৬ ডিজিটের রোল নম্বর দিন।',
      'error.reg': '৮ ডিজিটের রেজিস্ট্রেশন নম্বর দিন।',
      'error.captcha': 'উত্তরটি মেলেনি। নতুন অঙ্কটি দেখে আবার চেষ্টা করুন।',

      'marquee.1': 'লগইন লাগবে না',
      'marquee.2': 'প্রিন্ট-রেডি মার্কশিট',
      'marquee.3': 'একই দিনে নোটিশ',
      'marquee.4': 'ম্যানুয়ালি যাচাই করা সেবা',
      'marquee.5': 'ছোট স্ক্রিনের জন্য তৈরি',

      'notices.eyebrow': 'নোটিশ বোর্ড',
      'notices.title': 'ডাউনলোডের আগে এটি পড়ুন।',
      'notices.copy': 'ফলাফল প্রকাশ, রি-স্ক্রুটিনির সময়সীমা ও সার্টিফিকেটের সর্বশেষ ঘোষণা।',
      'notices.deadlineLabel': 'রি-স্ক্রুটিনির আবেদন বন্ধ হবে',
      'notices.deadlineMeta': 'অফিসে অথবা হোয়াটসঅ্যাপে আবেদন করুন। সময়ের আগে ট্রানজেকশন আইডি পাঠান।',
      'notices.deadlineBtn': 'রি-স্ক্রুটিনির আবেদন',
      'notices.foot': 'প্রতিটি নোটিশ অফিসের সামনের বোর্ডেও টাঙানো হয়।',
      'notices.all': 'সব নোটিশ দেখুন',
      'notice.1.title': 'এসএসসি ও এইচএসসি টেস্ট পরীক্ষার ফলাফল প্রকাশ',
      'notice.1.desc': '২০২৬ সালের দুই টেস্ট পরীক্ষার ফলাফল প্রকাশ হয়েছে। ফলাফল পেজ থেকে মার্কশিট প্রিন্ট করা যাবে।',
      'notice.2.title': 'রি-স্ক্রুটিনির আবেদন: ১৫–২১ নভেম্বর',
      'notice.2.desc': 'প্রকাশের সাত দিন পর্যন্ত আবেদন নেওয়া হবে। প্রতি বিষয় {fee}, ম্যানুয়ালি পরিশোধযোগ্য।',
      'notice.3.title': 'সার্টিফিকেট ও ট্রান্সক্রিপ্ট কাউন্টার চালু',
      'notice.3.desc': 'সকাল ৯টা থেকে বিকেল ৪টা পর্যন্ত প্রশংসাপত্র, চরিত্রপত্র ও ট্রান্সক্রিপ্ট নেওয়া যাবে।',
      'notice.4.title': 'এইচএসসি ব্যবহারিক পরীক্ষার রুটিন',
      'notice.4.desc': 'বিজ্ঞান ও ব্যবসায় শিক্ষা গ্রুপের ব্যবহারিক পরীক্ষার সময়সূচি প্রকাশ হয়েছে।',
      'notice.5.title': 'পরীক্ষার্থীদের জন্য পরীক্ষা হলের নির্দেশনা',
      'notice.5.desc': 'প্রবেশপত্র ও স্বচ্ছ পানির বোতল সঙ্গে আনুন। ডিজিটাল ঘড়ি ব্যবহার করা যাবে না।',
      'wa.tip': 'ফলাফলে সমস্যা?',
      'month.nov': 'নভে',
      'tag.new': 'নতুন',
      'tag.pdf': 'পিডিএফ',
      'tag.services': 'সেবা',
      'tag.exam': 'পরীক্ষা',
      'countdown.closed': 'সময় শেষ',
      'countdown.days': 'দিন',
      'countdown.hours': 'ঘণ্টা',
      'countdown.mins': 'মিনিট',

      'stats.eyebrow': 'এই পরীক্ষার তথ্য',
      'stats.title': 'সংখ্যায় ফলাফল।',
      'stats.copy': 'নির্বাচিত পরীক্ষার প্রকাশিত ফলাফলের সারসংক্ষেপ।',
      'stats.examinees': 'মোট প্রকাশিত পরীক্ষার্থী',
      'stats.pass': 'পাসের হার',
      'stats.gpa5': 'জিপিএ ৫.০০',
      'stats.highest': 'সর্বোচ্চ জিপিএ',
      'stats.chartTitle': 'গ্রুপভিত্তিক পাসের হার',
      'stats.chartSub': 'প্রকাশিত পরীক্ষার্থীর শতাংশ',
      'stats.chartFoot': 'প্রকাশিত ফলাফল থেকে হিসাব করা',
      'stats.published': 'প্রকাশ: {date}',
      'stats.showing': 'দেখানো হচ্ছে',
      'stats.publishedChip': 'প্রকাশিত',
      'group.science': 'বিজ্ঞান',
      'group.business': 'ব্যবসায় শিক্ষা',
      'group.humanities': 'মানবিক',

      'toppers.eyebrow': 'মেধা তালিকা',
      'toppers.title': 'যাদের নাম প্রকাশের অনুমতি আছে।',
      'toppers.copy': 'শুধু যেসব শিক্ষার্থীর অভিভাবক লিখিত সম্মতি দিয়েছেন তাদের নাম এখানে আছে। পূর্ণ তালিকা পরীক্ষা অফিসে পাওয়া যাবে।',
      'toppers.note': 'রোল নম্বরের কিছু অংশ গোপন রাখা হয়েছে। প্রতিষ্ঠান কোনো যোগাযোগের তথ্য প্রকাশ করে না।',
      'toppers.gpa': 'জিপিএ',
      'toppers.empty': 'এই পরীক্ষার ফলাফল প্রকাশ হলে মেধা তালিকা দেখা যাবে।',
      'toppers.loading': 'মেধা তালিকা তৈরি হচ্ছে…',

      'grading.eyebrow': 'গ্রেডিং পদ্ধতি',
      'grading.title': 'মার্ক থেকে জিপিএ, এক নজরে।',
      'grading.copy': 'বোর্ড-ধাঁচের গ্রেডিং স্কেল। প্রকাশিত যেকোনো বিষয়ে F পেলে ফলাফল অকৃতকার্য।',
      'grading.range': 'মার্কের পরিসর',
      'grading.grade': 'গ্রেড',
      'grading.point': 'গ্রেড পয়েন্ট',
      'grading.note': 'মন্তব্য',
      'grading.scaleNote': 'আটটি বিষয়ের গ্রেড পয়েন্টের গড়ই জিপিএ। চতুর্থ (ঐচ্ছিক) বিষয়ের শুধু ২-এর বেশি পয়েন্ট যোগ হয়।',
      'grading.badge': '২০২৬ স্কেল',
      'grading.caption': 'গ্রেডিং স্কেল',
      'remark.outstanding': 'অসাধারণ',
      'remark.excellent': 'দক্ষ',
      'remark.verygood': 'খুব ভালো',
      'remark.good': 'ভালো',
      'remark.satisfactory': 'সন্তোষজনক',
      'remark.pass': 'উত্তীর্ণ',
      'remark.fail': 'অকৃতকার্য',
      'calc.title': 'জিপিএ ক্যালকুলেটর',
      'calc.sub': 'গ্রেড বেছে নিন — ফলাফল সঙ্গে সঙ্গে বদলাবে।',
      'calc.group': 'গ্রুপ',
      'calc.optional': 'ঐচ্ছিক (চতুর্থ) বিষয়',
      'calc.none': 'নেই',
      'calc.result': 'আপনার জিপিএ',
      'calc.note': 'এটি শুধু আনুমানিক হিসাব। প্রকাশিত মার্কশিটই চূড়ান্ত।',
      'calc.reset': 'রিসেট',
      'calc.loading': 'বিষয় লোড হচ্ছে…',
      'calc.resetToast': 'ক্যালকুলেটর রিসেট হয়েছে',

      'services.eyebrow': 'ফলাফলের পরে',
      'services.title': 'এরপর যা দরকার।',
      'services.copy': 'রি-স্ক্রুটিনি, সার্টিফিকেট ও ট্রান্সক্রিপ্ট — এখানে আবেদন করুন, ফি ম্যানুয়ালি দিন, তারপর হোয়াটসঅ্যাপে ট্রানজেকশন আইডি পাঠান।',
      'service.rescrutiny': 'রি-স্ক্রুটিনি',
      'service.rescrutinyDesc': 'পরীক্ষা কমিটি নির্দিষ্ট বিষয়ের খাতা আবার যাচাই করে, একবারে একটি বিষয়।',
      'service.certificate': 'সার্টিফিকেট',
      'service.certificateDesc': 'প্রশংসাপত্র, চরিত্রপত্র অথবা স্কুল ছাড়ার সনদ।',
      'service.transcript': 'ট্রান্সক্রিপ্ট',
      'service.transcriptDesc': 'সিল ও স্বাক্ষরসহ একাডেমিক ট্রান্সক্রিপ্ট — উচ্চশিক্ষা বা চাকরির জন্য।',
      'service.fee': 'ফি',
      'service.apply': 'আবেদন',
      'service.perSubject': 'বিষয়',
      'service.perCopy': 'কপি',

      'help.eyebrow': 'হেল্প ডেস্ক',
      'help.title': 'আটকে গেছেন? মানুষই সাহায্য করবে।',
      'help.copy': 'রোল নম্বর হারানো, ভুল তথ্য বা রি-স্ক্রুটিনির সময় — সরাসরি পরীক্ষা অফিসে জানান।',
      'help.hours': 'অফিস সময়',
      'help.reply': 'সাধারণত এক কর্মদিবসে উত্তর',
      'help.wa': 'অফিসে মেসেজ দিন',
      'faq.q1': 'রোল নম্বর ভুলে গেছি, কী করব?',
      'faq.a1': 'হোমপেজে “শুধু রেজিস্ট্রেশন নম্বর দিয়ে খুঁজুন” ব্যবহার করুন। দুটোই না থাকলে শিক্ষার্থীর পূর্ণ নাম, শ্রেণি ও অভিভাবকের ফোন নম্বর দিয়ে অফিসে মেসেজ দিন — অফিস যাচাই করে রোল জানিয়ে দেবে।',
      'faq.q2': 'মার্কশিটে ভুল তথ্য দেখাচ্ছে।',
      'faq.a2': 'প্রিন্ট করে ভুলটি দাগিয়ে তিন কর্মদিবসের মধ্যে অফিসে জমা দিন, অথবা রেফারেন্সসহ হোয়াটসঅ্যাপে ছবি পাঠান। সংশোধনের কোনো ফি নেই; নতুন মার্কশিট পেতে সাধারণত ২–৩ কর্মদিবস লাগে।',
      'faq.q3': 'রি-স্ক্রুটিনির ফল কখন পাব?',
      'faq.a3': 'আবেদনের শেষ তারিখের ৭–১০ কর্মদিবসের মধ্যে SMS বা হোয়াটসঅ্যাপে জানানো হয়। মার্ক বদলালে সংশোধিত মার্কশিট দেওয়া হয়।',
      'faq.q4': 'প্রিন্ট আউট কি অফিসিয়াল?',
      'faq.a4': 'প্রিন্ট কপি ব্যক্তিগত ব্যবহারের জন্য। সিল ও স্বাক্ষরযুক্ত কপি চাইলে সেবা পেজ থেকে সার্টিফিকেট বা ট্রান্সক্রিপ্টের আবেদন করুন।',
      'faq.q5': 'আমার ফলাফল কি সবাই দেখতে পাবে?',
      'faq.a5': 'প্রতিষ্ঠান শুধু অনুমোদিত তথ্য প্রকাশ করে — রোল, রেজিস্ট্রেশন, নাম ও মার্ক। আপনি চাইলে অফিসে জানিয়ে শিক্ষার্থীর ফলাফল প্রকাশ বন্ধ করতে পারেন।',
      'faq.q6': 'ফি কীভাবে দেব?',
      'faq.a6': 'বিকাশ, নগদ, রকেট বা ব্যাংকে টাকা দিয়ে ট্রানজেকশন আইডি ফর্মে দিন এবং হোয়াটসঅ্যাপে পাঠান। কার্ড নম্বর, পিন বা পাসওয়ার্ড কখনো কারও সঙ্গে শেয়ার করবেন না।',

      'cta.kicker': 'হোয়াটসঅ্যাপে নোটিশ',
      'cta.title': 'ফলাফলের খবর সবার আগে।',
      'cta.copy': 'ফলাফল প্রকাশ, রি-স্ক্রুটিনির সময়সীমা আর সার্টিফিকেটের আপডেট সরাসরি হোয়াটসঅ্যাপে পান।',
      'cta.btn': 'হোয়াটসঅ্যাপে যুক্ত হোন',
      'cta.btn2': 'নোটিশ পড়ুন',
      'cta.stat1': 'ম্যানুয়াল যাচাই',
      'cta.stat2': 'কর্মদিবসে উত্তর',
      'cta.stat3': 'অনলাইন পেমেন্ট নেই',

      'footer.about': 'ফলাফল প্রকাশ, মার্কশিট, সার্টিফিকেট ও অভিভাবক সহায়তা — আমাদের স্কুল ও কলেজের এক অফিসিয়াল পোর্টালে।',
      'footer.badge1': 'অফিসিয়াল পোর্টাল',
      'footer.badge2': 'প্রিন্ট-রেডি',
      'footer.badge3': 'মোবাইল-ফার্স্ট',
      'footer.results': 'ফলাফল',
      'footer.examResults': 'পরীক্ষার ফলাফল',
      'footer.noticeBoard': 'নোটিশ বোর্ড',
      'footer.grading': 'গ্রেডিং স্কেল',
      'footer.gpaCalc': 'জিপিএ ক্যালকুলেটর',
      'footer.services': 'সেবা',
      'footer.rescrutiny': 'রি-স্ক্রুটিনি',
      'footer.certificate': 'সার্টিফিকেট',
      'footer.transcript': 'ট্রান্সক্রিপ্ট',
      'footer.fees': 'সেবার ফি',
      'footer.help': 'সহায়তা',
      'footer.faq': 'সাধারণ প্রশ্ন',
      'footer.officeHours': 'অফিস সময়',
      'footer.privacy': 'গোপনীয়তা',
      'footer.contact': 'যোগাযোগ',
      'footer.hours': 'অফিস সময়',
      'footer.step1': 'রোল ও রেজিস্ট্রেশন দিন',
      'footer.step1d': 'হোমপেজের সার্চ কার্ড ব্যবহার করুন।',
      'footer.step2': 'মার্কশিট যাচাই করুন',
      'footer.step2d': 'বিষয়ভিত্তিক মার্ক, গ্রেড ও জিপিএ দেখুন।',
      'footer.step3': 'প্রয়োজনে সেবা নিন',
      'footer.step3d': 'রি-স্ক্রুটিনি, সার্টিফিকেট বা ট্রান্সক্রিপ্ট।',
      'footer.waTitle': 'ফলাফলের নোটিশ হোয়াটসঅ্যাপে',
      'footer.waCopy': 'অফিসে না এসেই প্রকাশের দিনই খবর পান।',
      'footer.waBtn': 'হোয়াটসঅ্যাপ খুলুন',
      'footer.copyright': '© {year} {institution}। সর্বস্বত্ব সংরক্ষিত।',
      'footer.policy': 'নীতিমালা',
      'footer.backTop': 'উপরে যান',
      'social.placeholder': 'config.js-এ এই সোশ্যাল লিংকটি দিন',
      'footer.chip1': 'বিকাশ',
      'footer.chip2': 'নগদ',
      'footer.chip3': 'রকেট',
      'footer.chip4': 'ব্যাংক ট্রান্সফার',
      'footer.chip5': 'ম্যানুয়াল যাচাই',

      'sp.title': 'ফলাফল এসেছে। এখন কাগজপত্র।',
      'sp.copy': 'রি-স্ক্রুটিনি, সার্টিফিকেট ও ট্রান্সক্রিপ্ট — এখানে আবেদন করুন, ফি ম্যানুয়ালি দিন, তারপর হোয়াটসঅ্যাপে ট্রানজেকশন আইডি পাঠান। অফিস প্রতিটি আবেদন নিজে যাচাই করে।',
      'sp.meta1': 'ম্যানুয়াল যাচাই',
      'sp.meta2': 'হোয়াটসঅ্যাপে পাঠানো',
      'sp.meta3': 'কার্ডের তথ্য নয়',
      'sp.stepSub': 'একবার ফর্ম পূরণ করুন, তারপর হোয়াটসঅ্যাপে প্রস্তুত মেসেজ পাঠান।',
      'sp.details': 'শিক্ষার্থীর তথ্য',
      'sp.name': 'শিক্ষার্থীর নাম',
      'sp.namePh': 'নিবন্ধন অনুযায়ী পূর্ণ নাম',
      'sp.phone': 'অভিভাবক / শিক্ষার্থীর ফোন',
      'sp.phoneHelp': 'বাংলাদেশি মোবাইল নম্বর, ১১ ডিজিট।',
      'sp.matchHelp': 'রোল ও রেজিস্ট্রেশন প্রকাশিত ফলাফলের সঙ্গে মিললে নাম ও বিষয় স্বয়ংক্রিয়ভাবে বসে যাবে।',
      'sp.serviceInfo': 'সেবার তথ্য',
      'sp.group': 'গ্রুপ',
      'sp.subjectsCount': 'নির্বাচিত বিষয়',
      'sp.subjectsHelp': 'যে বিষয়গুলোর খাতা আবার দেখাতে চান সেগুলো বেছে নিন। প্রতি বিষয় ৳{fee}।',
      'sp.certType': 'সার্টিফিকেটের ধরন',
      'sp.certTestimonial': 'প্রশংসাপত্র',
      'sp.certCharacter': 'চরিত্রপত্র',
      'sp.certTransfer': 'স্কুল ছাড়ার সনদ',
      'sp.certDuplicate': 'ডুপ্লিকেট মার্কশিট',
      'sp.copies': 'কপি সংখ্যা',
      'sp.copiesHelp': 'প্রতিটি কপির জন্য আলাদা ফি।',
      'sp.purpose': 'উদ্দেশ্য',
      'sp.purposeHigher': 'উচ্চশিক্ষা',
      'sp.purposeJob': 'চাকরির আবেদন',
      'sp.purposeEmbassy': 'দূতাবাস / ভিসা',
      'sp.purposeOther': 'অন্যান্য',
      'sp.delivery': 'ডেলিভারি',
      'sp.collect': 'অফিস থেকে সংগ্রহ',
      'sp.collectSub': 'উত্তরা ক্যাম্পাস, অফিস সময়ে',
      'sp.courier': 'কুরিয়ার',
      'sp.courierSub': 'সারা বাংলাদেশে; চার্জ ডেলিভারির সময়',
      'sp.address': 'কুরিয়ারের ঠিকানা',
      'sp.addressPh': 'বাড়ি, রোড, এলাকা, জেলা, পোস্টকোড',
      'sp.payment': 'পেমেন্ট',
      'sp.payMethod': 'যেভাবে দিয়েছেন',
      'sp.payBank': 'ব্যাংক ট্রান্সফার',
      'sp.trx': 'ট্রানজেকশন আইডি',
      'sp.trxPh': 'যেমন 8N7A2K4L9Q',
      'sp.trxHelp': 'বিকাশ / নগদ / রকেট TrxID অথবা ব্যাংক জমার স্লিপ নম্বর।',
      'sp.payNote': 'অফিস কখনো কার্ড নম্বর, পিন, ওটিপি বা পাসওয়ার্ড চায় না। শুধু config.js-এ দেওয়া নম্বরে টাকা দিন।',
      'sp.save': 'পরেরবারের জন্য তথ্য সংরক্ষণ করুন',
      'sp.saveHelp': 'শুধু এই ব্রাউজারে থাকে। কোনো সার্ভারে যায় না।',
      'sp.submit': 'হোয়াটসঅ্যাপে আবেদন পাঠান',
      'sp.submitNote': 'এখানে কোনো টাকা কাটা হয় না, কিছু প্রকাশও হয় না। আপনি হোয়াটসঅ্যাপে Send চাপার পরই অফিস আবেদন পাবে।',
      'sp.terms': 'শর্তাবলি',
      'sp.privacy': 'গোপনীয়তা',
      'sp.refund': 'ফেরত নীতি',
      'sp.successTitle': 'আবেদন তৈরি হয়েছে',
      'sp.successCopy': 'প্রস্তুত মেসেজটি হোয়াটসঅ্যাপে পাঠান — আপনি Send চাপার পরই অফিস তা পাবে।',
      'sp.refLabel': 'রেফারেন্স',
      'sp.keepRef': 'পরবর্তী যোগাযোগের জন্য এই রেফারেন্সটি রাখুন।',
      'sp.openWa': 'হোয়াটসঅ্যাপ আবার খুলুন',
      'sp.continue': 'আরেকটি আবেদন করুন',
      'sp.historyTitle': 'এই ব্রাউজার থেকে করা আবেদন',
      'sp.clearHistory': 'ইতিহাস মুছুন',
      'sp.summary': 'আবেদনের সারাংশ',
      'sp.summaryService': 'সেবা',
      'sp.summaryBasis': 'বিষয়',
      'sp.summaryDelivery': 'ডেলিভারি',
      'sp.courierNote': 'কুরিয়ার চার্জ ডেলিভারি পার্টনারকে দিতে হবে।',
      'sp.total': 'এখন দিতে হবে',
      'sp.summaryNote': 'আগে টাকা দিন, তারপর ট্রানজেকশন আইডিসহ ফর্ম পাঠান। অফিস টাকা যাচাই করে প্রসেস করে।',
      'sp.next': 'এরপর কী হবে',
      'sp.next1': 'হোয়াটসঅ্যাপে আপনার তথ্য নিয়ে মেসেজ খুলবে। Send চাপুন।',
      'sp.next2': 'অফিস পেমেন্ট যাচাই করে তারিখ জানাবে।',
      'sp.next3': 'অফিস থেকে সংগ্রহ করুন বা কুরিয়ারে বুঝে নিন।',
      'sp.processEyebrow': 'এরপর কী',
      'sp.processTitle': 'ফর্ম থেকে সিলযুক্ত কাগজ।',
      'sp.processCopy': 'ছোট একটি অফিস এটি হাতে করে। মেসেজ করার সময় রেফারেন্স ও ট্রানজেকশন আইডি প্রস্তুত রাখুন।',
      'sp.p1': 'হোয়াটসঅ্যাপে পাঠান',
      'sp.p1d': 'আপনার তথ্য এক মেসেজে যাবে। এই সাইটে কিছু আপলোড হয় না।',
      'sp.p2': 'অফিস যাচাই করে',
      'sp.p2d': 'পেমেন্ট ও ফলাফল ম্যানুয়ালি যাচাই হয়। ভুল TrxID বা বিষয় বাদ পড়লে জানানো হয়।',
      'sp.p3': 'সংগ্রহ বা কুরিয়ার',
      'sp.p3d': 'রি-স্ক্রুটিনির ফল ৭–১০ কর্মদিবসে, সার্টিফিকেট ২–৩ কর্মদিবসে।',
      'sp.savedBanner': 'এই ব্রাউজারের সংরক্ষিত তথ্য বসানো হয়েছে।',
      'sp.clearSaved': 'সংরক্ষণ মুছুন',
      'sp.matchOk': 'রেকর্ড মিলেছে: {name} · {group}',
      'sp.matchNone': 'এই নম্বর দিয়ে প্রকাশিত কোনো ফলাফল মেলেনি। তবু আবেদন করতে পারেন — অফিস যাচাই করবে।',
      'sp.perSubject': 'প্রতি বিষয়',
      'sp.perCopy': 'প্রতি কপি',
      'sp.papers': 'বিষয়',
      'sp.copiesWord': 'কপি',
      'sp.payTo': 'টাকা পাঠান',
      'sp.amount': 'টাকার পরিমাণ',
      'sp.copyNumber': 'নম্বর কপি করুন',
      'sp.copied': 'কপি হয়েছে',
      'sp.copyFail': 'কপি করা যায়নি। নম্বরটি নিজে কপি করুন।',
      'sp.accountName': 'অ্যাকাউন্টের নাম',
      'sp.accountNo': 'অ্যাকাউন্ট নম্বর',
      'sp.routing': 'রাউটিং নম্বর',
      'sp.bankName': 'ব্যাংক',
      'sp.personal': 'পার্সোনাল',
      'sp.fix': 'নিচের বিষয়গুলো ঠিক করুন:',
      'sp.historyEmpty': 'এই ব্রাউজার থেকে এখনো কোনো আবেদন পাঠানো হয়নি।',
      'sp.historyCleared': 'আবেদনের ইতিহাস মুছে ফেলা হয়েছে',
      'sp.clearedSaved': 'সংরক্ষিত তথ্য মুছে ফেলা হয়েছে',
      'sp.savedToast': 'পরেরবারের জন্য তথ্য সংরক্ষণ হয়েছে',
      'err.name': 'শিক্ষার্থীর পূর্ণ নাম দিন।',
      'err.phone': 'সঠিক বাংলাদেশি মোবাইল নম্বর দিন (01XXXXXXXXX)।',
      'err.subjects': 'অন্তত একটি বিষয় বেছে নিন।',
      'err.trx': 'পেমেন্টের ট্রানজেকশন আইডি দিন।',
      'err.address': 'কুরিয়ারের ঠিকানা দিন।',
      'err.copies': '১ থেকে ৫ কপির মধ্যে দিন।',
      'policy.eyebrow': 'নীতিমালা',
      'policy.title': 'স্বচ্ছতা, লিখিতভাবে।',
      'policy.copy': 'এই পোর্টাল কীভাবে তথ্য, পেমেন্ট, ফেরত ও ডেলিভারি সামলায় — অভিভাবক ও শিক্ষার্থীদের জন্য লেখা।',
      'policy.updated': 'সর্বশেষ হালনাগাদ',
      'policy.updatedDate': '১৪ নভেম্বর ২০২৬',
      'policy.privacy': 'গোপনীয়তা',
      'policy.terms': 'শর্তাবলি',
      'policy.refund': 'ফেরত নীতি',
      'policy.delivery': 'ডেলিভারি',
      'policy.note': 'যেকোনো অংশের সহজ বাংলা ব্যাখ্যা পরীক্ষা অফিস থেকে নেওয়া যাবে।',
      'policy.needHelp': 'কপি বা সংশোধন দরকার?',
      'policy.needHelpCopy': 'রোল নম্বর ও অভিভাবকের ফোন নম্বর দিয়ে পরীক্ষা অফিসে মেসেজ দিন। যাচাই করে এক কর্মদিবসে উত্তর দেওয়া হবে।',
      'policy.contact': 'পরীক্ষা অফিসে যোগাযোগ',
      'policy.tabsAria': 'নীতিমালার অংশ',
      'result.title': 'মার্কশিট',
      'result.print': 'প্রিন্ট / পিডিএফ',
      'result.printShort': 'প্রিন্ট',
      'result.copy': 'শেয়ার লিংক কপি',
      'result.rescrutiny': 'রি-স্ক্রুটিনি',
      'result.crumbHome': 'হোম',
      'result.crumbResult': 'ফলাফল',
      'result.loading': 'রেকর্ড যাচাই হচ্ছে…',
      'result.actionsNote': 'এই কপিটি ব্যক্তিগত ব্যবহারের জন্য। সিলযুক্ত অফিসিয়াল কপির জন্য সার্টিফিকেটের আবেদন করুন।',
      'result.notFoundTitle': 'এই তথ্য দিয়ে কোনো ফলাফল পাওয়া যায়নি',
      'result.notFoundCopy': 'নিচের বিষয়গুলো দেখে আবার চেষ্টা করুন।',
      'result.tip1': 'পরীক্ষা ও বছর ঠিক আছে কি না দেখুন।',
      'result.tip2': 'রোল ৬ ডিজিট এবং রেজিস্ট্রেশন ৮ ডিজিট।',
      'result.tip3': 'ফলাফল প্রকাশের পর ২৪ ঘণ্টা পর্যন্ত সময় লাগতে পারে।',
      'result.tryAgain': 'আবার খুঁজুন',
      'result.askWa': 'হোয়াটসঅ্যাপে জিজ্ঞাসা',
      'result.anotherTitle': 'আরেকটি ফলাফল',
      'result.afterTitle': 'মার্ক নিয়ে আপত্তি?',
      'result.afterCopy': 'ফলাফল প্রকাশের সাত দিনের মধ্যে রি-স্ক্রুটিনির আবেদন করা যায়। ফি অফিসে ম্যানুয়ালি পরিশোধ করতে হয়।',
      'result.afterBtn': 'রি-স্ক্রুটিনির আবেদন',
      'result.recentTitle': 'সাম্প্রতিক দেখা ফলাফল',
      'result.recentEmpty': 'এই ব্রাউজারে এখনো কোনো ফলাফল দেখা হয়নি।',
      'result.copied': 'শেয়ার লিংক কপি হয়েছে',
      'result.copyFail': 'কপি করা যায়নি। ঠিকানার লিংকটি নিজে কপি করুন।',
      'result.invalid': 'লিংকে রোল বা রেজিস্ট্রেশন নম্বর নেই।',
      'result.invalidReg': 'লিংকে রেজিস্ট্রেশন নম্বর নেই। শিক্ষার্থীর ৮ ডিজিটের রেজিস্ট্রেশন নম্বর নিন।',

      'sheet.title': 'মার্কশিট',
      'sheet.subtitle': 'একাডেমিক ট্রান্সক্রিপ্ট',
      'sheet.verified': 'যাচাইকৃত রেকর্ড',
      'sheet.verifiedSub': 'পরীক্ষা অফিস প্রকাশিত',
      'sheet.signature': 'স্বাক্ষর',
      'sheet.name': 'শিক্ষার্থীর নাম',
      'sheet.father': 'পিতার নাম',
      'sheet.mother': 'মাতার নাম',
      'sheet.roll': 'রোল নম্বর',
      'sheet.reg': 'রেজিস্ট্রেশন নম্বর',
      'sheet.group': 'গ্রুপ',
      'sheet.dob': 'জন্ম তারিখ',
      'sheet.session': 'শিক্ষাবর্ষ',
      'sheet.code': 'কোড',
      'sheet.subject': 'বিষয়',
      'sheet.full': 'পূর্ণমান',
      'sheet.obtained': 'প্রাপ্ত',
      'sheet.grade': 'গ্রেড',
      'sheet.point': 'পয়েন্ট',
      'sheet.total': 'মোট',
      'sheet.optional': 'ঐচ্ছিক',
      'sheet.totalMarks': 'মোট নম্বর',
      'sheet.gpa': 'জিপিএ',
      'sheet.withoutOptional': 'ঐচ্ছিক ছাড়া',
      'sheet.position': 'মেধাক্রম',
      'sheet.passed': 'উত্তীর্ণ',
      'sheet.failed': 'অকৃতকার্য',
      'sheet.principal': 'অধ্যক্ষ',
      'sheet.controller': 'পরীক্ষা নিয়ন্ত্রক',
      'sheet.classTeacher': 'শ্রেণি শিক্ষক',
      'sheet.note': 'প্রতিষ্ঠানের নিজস্ব ফলাফল ডেটাবেজ থেকে তৈরি। কোনো কাটাকাটি বা পরিবর্তন করা হলে এই কপি বাতিলযোগ্য। রোল ও রেজিস্ট্রেশন নম্বর গোপন রাখুন।',
      'sheet.printFooter': '{institution} · পরীক্ষা অফিস · প্রকাশ {date}',
    }
  };

  var lang = (function () {
    var saved = null;
    try { saved = localStorage.getItem((CONFIG.storageKeys || {}).lang || 'er.lang.v1'); } catch (e) {}
    return saved === 'en' || saved === 'bn' ? saved : (CONFIG.defaultLang === 'en' ? 'en' : 'bn');
  })();

  function t(key, vars) {
    var table = DICT[lang] || DICT.en;
    var text = table[key];
    if (text === undefined) text = DICT.en[key];
    if (text === undefined) return key;
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        text = text.replace(new RegExp('\\{' + name + '\\}', 'g'), vars[name]);
      });
    }
    return text;
  }

  /* -------------------------------------------------------------- utilities */
  function esc(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function normalizeDigits(value) {
    return String(value === null || value === undefined ? '' : value).replace(/[০-৯]/g, function (digit) {
      return String('০১২৩৪৫৬৭৮৯'.indexOf(digit));
    });
  }

  function number(value) {
    var numeric = Number(value);
    if (isNaN(numeric)) return '0';
    return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(numeric);
  }

  function money(amount) {
    var value = Number(amount);
    if (isNaN(value)) return '৳0';
    return '৳' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
  }

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { localStorage.setItem(key, value); return true; } catch (e) { return false; }
  }
  function storageRemove(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  }
  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed === null || parsed === undefined ? fallback : parsed;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }

  function formatDate(value, opts) {
    if (!value) return '—';
    var date = value instanceof Date ? value : new Date(value);
    if (isNaN(date.getTime())) return String(value);
    var options = opts || { day: 'numeric', month: 'short', year: 'numeric' };
    try {
      return new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-GB', options).format(date);
    } catch (e) {
      return date.toDateString();
    }
  }

  function formatDateTime(value) {
    return formatDate(value, { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function referenceId(prefix) {
    var now = new Date();
    var yy = String(now.getFullYear()).slice(-2);
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var dd = String(now.getDate()).padStart(2, '0');
    var alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var tail = '';
    for (var i = 0; i < 4; i++) tail += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    return (prefix || 'ER') + '-' + yy + mm + dd + '-' + tail;
  }

  function waLink(message) {
    var text = message || 'Hi, I need help with my exam result';
    return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

  function openExternal(url) {
    var win = window.open(url, '_blank', 'noopener,noreferrer');
    if (win) win.opener = null;
  }

  /* ---------------------------------------------------------------- toasts */
  function toast(message, type) {
    var region = document.getElementById('toastRegion');
    if (!region) return;
    var node = document.createElement('div');
    node.className = 'toast ' + (type || 'success');
    node.setAttribute('role', 'status');
    node.innerHTML =
      '<span class="toast-icon"><i data-lucide="' + (type === 'error' ? 'alert-triangle' : type === 'info' ? 'info' : 'check') + '"></i></span>' +
      '<span>' + esc(message) + '</span>';
    region.appendChild(node);
    refreshIcons();
    requestAnimationFrame(function () { node.classList.add('is-in'); });
    setTimeout(function () {
      node.classList.remove('is-in');
      node.classList.add('is-out');
      setTimeout(function () { node.remove(); }, 300);
    }, 3200);
  }

  /* ----------------------------------------------------------------- theme */
  function currentTheme() {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }

  function applyTheme(theme, animate) {
    var html = document.documentElement;
    var isDark = theme === 'dark';
    if (animate) {
      html.classList.add('theme-anim');
      setTimeout(function () { html.classList.remove('theme-anim'); }, 320);
    }
    html.classList.toggle('dark', isDark);
    html.setAttribute('data-theme', theme);
    try { localStorage.setItem((CONFIG.storageKeys || {}).theme || 'er.theme.v1', theme); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#060B16' : '#FFFFFF');
    document.querySelectorAll('[data-logo]').forEach(function (img) {
      var next = (CONFIG.logo || {})[theme];
      if (next && img.getAttribute('src') !== next) img.setAttribute('src', next);
    });
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      button.setAttribute('aria-label', t('nav.themeSwitch'));
      button.setAttribute('title', t('nav.themeSwitch'));
    });
  }

  function toggleTheme() {
    applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
  }

  /* ---------------------------------------------------------------- language */
  function applyLanguage(next) {
    lang = next === 'en' ? 'en' : 'bn';
    try { localStorage.setItem((CONFIG.storageKeys || {}).lang || 'er.lang.v1', lang); } catch (e) {}
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = DICT[lang][el.getAttribute('data-i18n')];
      if (value === undefined) return;
      if (value.indexOf('{fee}') !== -1) {
        value = value.replace(/\{fee\}/g, money((CONFIG.fees || {}).rescrutinyPerSubject));
      }
      el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var value = DICT[lang][el.getAttribute('data-i18n-html')];
      if (value !== undefined) el.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var value = DICT[lang][el.getAttribute('data-i18n-ph')];
      if (value !== undefined) el.setAttribute('placeholder', value);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var value = DICT[lang][el.getAttribute('data-i18n-aria')];
      if (value !== undefined) el.setAttribute('aria-label', value);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var value = DICT[lang][el.getAttribute('data-i18n-title')];
      if (value !== undefined) el.setAttribute('title', value);
    });

    document.querySelectorAll('[data-lang-label]').forEach(function (el) {
      el.textContent = lang === 'bn' ? 'EN' : 'বাংলা';
    });
    document.querySelectorAll('[data-lang-toggle]').forEach(function (el) {
      el.setAttribute('aria-label', t('nav.langSwitch'));
      el.setAttribute('title', t('nav.langSwitch'));
    });
    document.querySelectorAll('[data-theme-toggle]').forEach(function (el) {
      el.setAttribute('aria-label', t('nav.themeSwitch'));
      el.setAttribute('title', t('nav.themeSwitch'));
    });
    document.querySelectorAll('[data-menu-label]').forEach(function (el) {
      var open = el.getAttribute('data-menu-label') === 'open';
      el.setAttribute('aria-label', open ? t('nav.menuOpen') : t('nav.menuClose'));
    });

    applyConfig();
    document.dispatchEvent(new CustomEvent('portal:lang', { detail: { lang: lang } }));
    refreshIcons();
  }

  function toggleLanguage() {
    applyLanguage(lang === 'bn' ? 'en' : 'bn');
  }

  /* --------------------------------------------------------- config binding */
  function cfgValue(path) {
    return String(path || '').split('.').reduce(function (acc, part) {
      return acc && acc[part] !== undefined ? acc[part] : '';
    }, CONFIG);
  }

  function applyConfig() {
    if (!CONFIG || !CONFIG.institutionName) return;
    document.querySelectorAll('[data-cfg]').forEach(function (el) {
      var value = cfgValue(el.getAttribute('data-cfg'));
      if (value) el.textContent = value;
    });
    document.querySelectorAll('[data-brand-sub]').forEach(function (el) {
      el.textContent = t('brand.sub', { eiin: CONFIG.eiin || '' });
    });
    document.querySelectorAll('[data-cfg-href]').forEach(function (el) {
      var key = el.getAttribute('data-cfg-href');
      if (key === 'phone') el.setAttribute('href', 'tel:' + String(CONFIG.phone || '').replace(/[^\d+]/g, ''));
      if (key === 'email') el.setAttribute('href', 'mailto:' + (CONFIG.email || ''));
      if (key === 'map') el.setAttribute('href', CONFIG.mapUrl || '#');
      if (key === 'address') el.setAttribute('href', CONFIG.mapUrl || '#');
    });
    document.querySelectorAll('[data-wa]').forEach(function (el) {
      var message = el.getAttribute('data-wa') || 'Hi, I need help with my exam result';
      el.setAttribute('href', waLink(message));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });
    document.querySelectorAll('[data-social]').forEach(function (el) {
      var key = el.getAttribute('data-social');
      var url = (CONFIG.social || {})[key];
      if (url) el.setAttribute('href', url);
      if (url && url !== '#') {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      } else {
        el.setAttribute('aria-disabled', 'true');
      }
    });
    document.querySelectorAll('[data-fee]').forEach(function (el) {
      var fee = (CONFIG.fees || {})[el.getAttribute('data-fee')];
      if (fee !== undefined) el.textContent = number(fee);
    });
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
    document.querySelectorAll('[data-copyright]').forEach(function (el) {
      el.innerHTML = esc(t('footer.copyright', {
        year: new Date().getFullYear(),
        institution: CONFIG.institutionName
      }));
    });
  }

  /* ---------------------------------------------------------- structured data */
  function institutionSchema() {
    return {
      '@type': 'EducationalOrganization',
      name: CONFIG.institutionName,
      telephone: '+' + String(CONFIG.whatsappNumber || '').replace(/\D/g, ''),
      email: CONFIG.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: CONFIG.address,
        addressCountry: 'BD'
      }
    };
  }

  function buildStructuredData(kind) {
    var fees = CONFIG.fees || {};
    if (kind === 'services') {
      return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: 'Exam result services',
        name: 'Re-scrutiny, certificate and transcript requests',
        provider: institutionSchema(),
        areaServed: { '@type': 'Country', name: 'Bangladesh' },
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: window.location.origin + window.location.pathname,
          servicePhone: '+' + String(CONFIG.whatsappNumber || '').replace(/\D/g, ''),
          availableLanguage: ['Bengali', 'English']
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Exam office services',
          itemListElement: [
            { '@type': 'Offer', name: 'Re-scrutiny per subject', priceCurrency: 'BDT', price: String(fees.rescrutinyPerSubject || '') },
            { '@type': 'Offer', name: 'Certificate per copy', priceCurrency: 'BDT', price: String(fees.certificate || '') },
            { '@type': 'Offer', name: 'Transcript per copy', priceCurrency: 'BDT', price: String(fees.transcript || '') }
          ]
        }
      };
    }
    if (kind === 'policy') {
      return {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Portal policies',
        description: 'Privacy, terms, refund and delivery policies for the exam result portal.',
        publisher: institutionSchema(),
        inLanguage: ['bn', 'en'],
        hasPart: [
          { '@type': 'WebPageElement', name: 'Privacy policy', url: '#privacy' },
          { '@type': 'WebPageElement', name: 'Terms of use', url: '#terms' },
          { '@type': 'WebPageElement', name: 'Refund policy', url: '#refund' },
          { '@type': 'WebPageElement', name: 'Delivery and booking policy', url: '#delivery' }
        ]
      };
    }
    return null;
  }

  function applyStructuredData() {
    document.querySelectorAll('script[data-ld]').forEach(function (node) {
      var schema = buildStructuredData(node.getAttribute('data-ld'));
      if (schema) node.textContent = JSON.stringify(schema);
    });
  }

  /* ------------------------------------------------------------------ exams */
  function publishedExams(includeArchived) {
    return (DATA.exams || []).filter(function (exam) {
      return exam.published !== false && (includeArchived || !exam.archived);
    }).sort(function (a, b) { return b.year - a.year; });
  }

  function examName(exam) {
    return lang === 'bn' && exam.nameBn ? exam.nameBn : exam.name;
  }

  function examLabel(exam) {
    return examName(exam) + ' ' + exam.year;
  }

  function fillExamSelect(select, includeArchived) {
    if (!select) return;
    var exams = publishedExams(includeArchived);
    if (!exams.length) return;
    var previous = select.value;
    select.innerHTML = exams.map(function (exam) {
      return '<option value="' + esc(exam.id) + '" data-year="' + exam.year + '">' + esc(examLabel(exam)) + '</option>';
    }).join('');
    var keep = exams.filter(function (exam) { return exam.id === previous; })[0];
    select.value = keep ? previous : exams[0].id;
  }

  function fillYearSelect(select, exams) {
    if (!select) return;
    var years = [];
    (exams || publishedExams(true)).forEach(function (exam) {
      if (years.indexOf(exam.year) === -1) years.push(exam.year);
    });
    years.sort(function (a, b) { return b - a; });
    var previous = Number(select.value);
    select.innerHTML = years.map(function (year) {
      return '<option value="' + year + '">' + (lang === 'bn' ? toBnDigits(year) : year) + '</option>';
    }).join('');
    if (years.indexOf(previous) !== -1) select.value = String(previous);
  }

  function toBnDigits(value) {
    if (lang !== 'bn') return String(value);
    var map = { 0: '০', 1: '১', 2: '২', 3: '৩', 4: '৪', 5: '৫', 6: '৬', 7: '৭', 8: '৮', 9: '৯' };
    return String(value).replace(/\d/g, function (d) { return map[d]; });
  }

  /* ------------------------------------------------------------ mobile menu */
  var menuTrigger = null;
  var lastFocused = null;

  function setOverlayLock(locked) {
    document.body.classList.toggle('is-locked', locked);
  }

  function trapFocus(container, event) {
    if (event.key !== 'Tab') return;
    var focusable = Array.prototype.filter.call(
      container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      function (el) { return el.offsetParent !== null || el === document.activeElement; }
    );
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openMenu() {
    var menu = document.getElementById('mobileMenu');
    var header = document.getElementById('siteHeader');
    if (!menu) return;
    lastFocused = document.activeElement;
    menu.setAttribute('aria-hidden', 'false');
    menu.classList.add('is-open');
    if (header) header.classList.add('is-open');
    setOverlayLock(true);
    var trigger = document.querySelector('[data-menu-label]');
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'true');
      trigger.setAttribute('data-menu-label', 'close');
      trigger.setAttribute('aria-label', t('nav.menuClose'));
      trigger.innerHTML = '<i data-lucide="x"></i>';
      refreshIcons();
    }
    setTimeout(function () {
      var first = menu.querySelector('a, button');
      if (first) first.focus();
    }, 60);
  }

  function closeMenu(restore) {
    var menu = document.getElementById('mobileMenu');
    var header = document.getElementById('siteHeader');
    if (!menu || !menu.classList.contains('is-open')) return;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    if (header) header.classList.remove('is-open');
    setOverlayLock(false);
    var trigger = document.querySelector('[data-menu-label]');
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('data-menu-label', 'open');
      trigger.setAttribute('aria-label', t('nav.menuOpen'));
      trigger.innerHTML = '<i data-lucide="menu"></i>';
      refreshIcons();
    }
    if (restore !== false && lastFocused) {
      try { lastFocused.focus(); } catch (e) {}
    }
  }

  /* ------------------------------------------------------------ search page */
  function initSearch() {
    var form = document.getElementById('searchForm');
    if (!form) return;

    var examSelect = form.querySelector('#examSelect');
    var yearSelect = form.querySelector('#yearSelect');
    var rollInput = form.querySelector('#rollInput');
    var regInput = form.querySelector('#regInput');
    var rollField = form.querySelector('#rollField');
    var regField = form.querySelector('#regField');
    var captchaField = form.querySelector('#captchaField');
    var captchaInput = form.querySelector('#captchaInput');
    var captchaQuestion = form.querySelector('#captchaQuestion');
    var captchaRefresh = form.querySelector('#captchaRefresh');
    var errorBox = form.querySelector('#searchError');
    var submitBtn = form.querySelector('#searchSubmit');
    var submitLabel = form.querySelector('[data-submit-label]');
    var regOnlyToggle = document.getElementById('regOnlyToggle');
    var regOnlyNote = document.getElementById('regOnlyNote');
    var regOnly = false;
    var expected = 0;

    fillExamSelect(examSelect, true);
    fillYearSelect(yearSelect, publishedExams(true));

    function newSum() {
      var a = 1 + Math.floor(Math.random() * 8);
      var b = 1 + Math.floor(Math.random() * 8);
      expected = a + b;
      if (captchaQuestion) captchaQuestion.textContent = t('search.captchaCalc', { a: toBnDigits(a), b: toBnDigits(b) });
      if (captchaInput) captchaInput.value = '';
    }

    function hideError() {
      if (!errorBox) return;
      errorBox.hidden = true;
      errorBox.innerHTML = '';
    }

    function showError(message, field) {
      if (!errorBox) return;
      errorBox.hidden = false;
      errorBox.innerHTML = '<i data-lucide="alert-triangle"></i><span>' + esc(message) + '</span>';
      refreshIcons();
      errorBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      if (field) field.focus();
    }

    function syncFromExam() {
      var exam = (DATA.exams || []).filter(function (row) { return row.id === examSelect.value; })[0];
      if (exam && yearSelect) yearSelect.value = String(exam.year);
      document.dispatchEvent(new CustomEvent('portal:exam', { detail: { id: examSelect.value, source: 'search' } }));
    }

    if (examSelect) {
      examSelect.addEventListener('change', function () {
        syncFromExam();
        hideError();
      });
    }
    if (yearSelect) {
      yearSelect.addEventListener('change', function () {
        var year = Number(yearSelect.value);
        var candidates = publishedExams(true).filter(function (exam) { return exam.year === year; });
        if (candidates.length && examSelect) {
          examSelect.value = candidates[0].id;
          document.dispatchEvent(new CustomEvent('portal:exam', { detail: { id: candidates[0].id, source: 'search' } }));
        }
      });
    }
    if (captchaRefresh) captchaRefresh.addEventListener('click', newSum);

    if (regOnlyToggle) {
      regOnlyToggle.addEventListener('click', function () {
        regOnly = !regOnly;
        form.classList.toggle('is-reg-only', regOnly);
        if (rollField) rollField.hidden = regOnly;
        if (rollInput) {
          rollInput.required = !regOnly;
          rollInput.disabled = regOnly;
        }
        if (regInput) regInput.setAttribute('aria-required', 'true');
        regOnlyToggle.textContent = t(regOnly ? 'search.withRoll' : 'search.regOnly');
        regOnlyToggle.setAttribute('aria-expanded', String(regOnly));
        if (regOnlyNote) regOnlyNote.hidden = !regOnly;
        hideError();
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      hideError();

      var examId = examSelect ? examSelect.value : '';
      var year = yearSelect ? yearSelect.value : '';
      var roll = rollInput ? normalizeDigits(rollInput.value).replace(/\s+/g, '') : '';
      var reg = regInput ? normalizeDigits(regInput.value).replace(/\s+/g, '') : '';
      var captcha = captchaInput ? normalizeDigits(captchaInput.value).trim() : '';

      if (!examId) return showError(t('error.exam'), examSelect);
      if (!regOnly && !/^\d{6}$/.test(roll)) return showError(t('error.roll'), rollInput);
      if (!/^\d{8}$/.test(reg)) return showError(t('error.reg'), regInput);
      if (CONFIG.captcha !== false && Number(captcha) !== expected) {
        newSum();
        return showError(t('error.captcha'), captchaInput);
      }

      var params = new URLSearchParams();
      params.set('exam', examId);
      params.set('year', year);
      if (!regOnly) params.set('roll', roll);
      params.set('reg', reg);

      writeJSON((CONFIG.storageKeys || {}).lastSearch || 'er.lastSearch.v1', {
        examId: examId,
        year: Number(year),
        roll: roll,
        reg: reg,
        at: new Date().toISOString()
      });

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = t('search.checking');
      window.location.href = '/result?' + params.toString();
    });

    newSum();
    renderLastSearch();
    document.addEventListener('portal:lang', function () {
      var examValue = examSelect ? examSelect.value : '';
      var yearValue = yearSelect ? yearSelect.value : '';
      fillExamSelect(examSelect, true);
      if (examSelect && examValue) examSelect.value = examValue;
      fillYearSelect(yearSelect, publishedExams(true));
      if (yearSelect && yearValue) yearSelect.value = yearValue;
      renderLastSearch();
    });
  }

  function renderLastSearch() {
    var wrap = document.getElementById('lastSearchWrap');
    if (!wrap) return;
    var saved = readJSON((CONFIG.storageKeys || {}).lastSearch || 'er.lastSearch.v1', null);
    if (!saved || !saved.examId || !saved.reg) {
      wrap.hidden = true;
      wrap.innerHTML = '';
      return;
    }
    var exam = (DATA.exams || []).filter(function (row) { return row.id === saved.examId; })[0];
    if (!exam) {
      wrap.hidden = true;
      return;
    }
    var params = new URLSearchParams();
    params.set('exam', exam.id);
    params.set('year', exam.year);
    if (saved.roll) params.set('roll', saved.roll);
    params.set('reg', saved.reg);
    wrap.hidden = false;
    wrap.innerHTML =
      '<a class="last-search-card" href="/result?' + params.toString() + '">' +
        '<span class="mini-icon"><i data-lucide="history"></i></span>' +
        '<span>' + esc(t('hero.lastLabel')) + ': <strong>' + (saved.roll ? esc(t('search.rollShort')) + ' ' + esc(saved.roll) : esc(t('search.regShort')) + ' ' + esc(saved.reg)) + '</strong> · ' + esc(examLabel(exam)) + '</span>' +
        '<i data-lucide="arrow-up-right" style="width:12px;height:12px;color:var(--muted)"></i>' +
      '</a>';
    refreshIcons();
  }

  /* ------------------------------------------------------------ stats block */
  var statsState = { examId: null };

  function initStats() {
    var section = document.getElementById('statsSection');
    if (!section) return;
    var select = section.querySelector('[data-stats-exam]');
    if (select) {
      fillExamSelect(select, true);
      select.addEventListener('change', function () {
        statsState.examId = select.value;
        var searchSelect = document.getElementById('examSelect');
        if (searchSelect) searchSelect.value = select.value;
        var yearSelect = document.getElementById('yearSelect');
        var exam = (DATA.exams || []).filter(function (row) { return row.id === select.value; })[0];
        if (yearSelect && exam) yearSelect.value = String(exam.year);
        document.dispatchEvent(new CustomEvent('portal:exam', { detail: { id: select.value, source: 'stats' } }));
        renderStats(select.value);
      });
      statsState.examId = select.value;
    }
    document.addEventListener('portal:exam', function (event) {
      if (!event.detail || event.detail.source === 'stats') return;
      if (select) select.value = event.detail.id;
      statsState.examId = event.detail.id;
      renderStats(event.detail.id);
    });
    document.addEventListener('portal:lang', function () {
      if (select) {
        var current = select.value;
        fillExamSelect(select, true);
        select.value = current;
      }
      renderStats(select ? select.value : statsState.examId);
      renderMerit(select ? select.value : statsState.examId);
    });
    renderStats(statsState.examId);
    renderMerit(statsState.examId);

    if ('IntersectionObserver' in window) {
      var seen = false;
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !seen) {
            seen = true;
            renderStats(select ? select.value : statsState.examId);
            observer.disconnect();
          }
        });
      }, { threshold: 0.3 });
      observer.observe(section);
    }
  }

  function animateNumber(el, value, suffix) {
    if (!el) return;
    var target = Number(value);
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var decimals = String(value).indexOf('.') !== -1 ? 2 : 0;
    if (reduced || !target) {
      el.textContent = (lang === 'bn' ? toBnDigits(target.toFixed(decimals)) : target.toFixed(decimals)) + (suffix || '');
      return;
    }
    var start = null;
    var duration = 1100;
    function frame(now) {
      if (!start) start = now;
      var progress = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = target * eased;
      el.textContent = (lang === 'bn' ? toBnDigits(current.toFixed(decimals)) : current.toFixed(decimals)) + (suffix || '');
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function renderStats(examId) {
    var section = document.getElementById('statsSection');
    if (!section) return;
    var exam = (DATA.exams || []).filter(function (row) { return row.id === examId; })[0] || publishedExams(false)[0];
    if (!exam) return;

    var rows = (DATA.results || []).filter(function (row) { return row.examId === exam.id; });
    var reports = rows.map(function (row) { return window.Grading.evaluate(row); });
    var passed = reports.filter(function (report) { return report && report.passed; });
    var gpa5 = reports.filter(function (report) { return report && report.gpa >= 4.999; });
    var highest = reports.reduce(function (max, report) { return report && report.gpa > max ? report.gpa : max; }, 0);
    var passRate = rows.length ? Math.round((passed.length / rows.length) * 100) : 0;

    var nameEl = section.querySelector('[data-stat-exam-name]');
    if (nameEl) nameEl.textContent = examLabel(exam);
    var metaEl = section.querySelector('[data-stat-exam-meta]');
    if (metaEl) metaEl.textContent = t('stats.published', { date: formatDate(exam.publishedAt) });

    animateNumber(section.querySelector('[data-stat="examinees"]'), rows.length);
    animateNumber(section.querySelector('[data-stat="passRate"]'), passRate);
    animateNumber(section.querySelector('[data-stat="gpa5"]'), gpa5.length);
    animateNumber(section.querySelector('[data-stat="highest"]'), highest.toFixed(2));

    var chart = section.querySelector('[data-group-chart]');
    if (chart) {
      var groups = [
        { key: 'science', label: t('group.science') },
        { key: 'business', label: t('group.business') },
        { key: 'humanities', label: t('group.humanities') }
      ];
      var baseY = 144;
      var topY = 32;
      var chartHeight = baseY - topY;
      var chartSummary = [];
      var bars = groups.map(function (group, index) {
        var groupRows = rows.filter(function (row) { return row.group === group.key; });
        var groupPassed = groupRows.filter(function (row) {
          var report = window.Grading.evaluate(row);
          return report && report.passed;
        });
        var pct = groupRows.length ? Math.round((groupPassed.length / groupRows.length) * 100) : 0;
        var height = Math.max(2, Math.round((pct / 100) * chartHeight));
        var x = 22 + index * 102;
        var label = lang === 'bn' ? toBnDigits(pct) : pct;
        chartSummary.push(group.label + ' ' + label + '%');
        return '<g>' +
          '<rect class="bar" x="' + x + '" y="' + (baseY - height) + '" width="58" height="' + height + '" rx="6"></rect>' +
          '<text class="val" x="' + (x + 29) + '" y="' + (baseY - height - 8) + '" text-anchor="middle">' + label + '%</text>' +
          '<text x="' + (x + 29) + '" y="164" text-anchor="middle">' + esc(group.label) + '</text>' +
        '</g>';
      }).join('');
      chart.setAttribute('aria-label', t('stats.chartTitle') + ': ' + chartSummary.join(', '));
      chart.innerHTML = '<svg class="chart-svg" viewBox="0 0 320 176" aria-hidden="true" focusable="false">' +
        '<defs><linearGradient id="barGrad" x1="0" y1="1" x2="0" y2="0">' +
          '<stop offset="0" stop-color="var(--primary)"></stop><stop offset="1" stop-color="var(--accent-strong)"></stop>' +
        '</linearGradient></defs>' +
        [0, 25, 50, 75, 100].map(function (tick) {
          var y = baseY - (tick / 100) * chartHeight;
          return '<line class="grid-line" x1="12" y1="' + y + '" x2="308" y2="' + y + '"></line>';
        }).join('') +
        bars +
        '</svg>';
      setTimeout(function () {
        chart.querySelectorAll('.bar').forEach(function (bar) { bar.classList.add('in'); });
      }, 80);
    }
    refreshIcons();
  }

  function maskRoll(roll) {
    var value = String(roll || '');
    return value.slice(0, 3) + '•••';
  }

  function initials(name) {
    return String(name || '?').split(/\s+/).slice(0, 2).map(function (part) {
      return part.charAt(0);
    }).join('').toUpperCase();
  }

  function renderMerit(examId) {
    var section = document.getElementById('meritSection');
    if (!section) return;
    if (CONFIG.showToppers === false) {
      section.hidden = true;
      return;
    }
    section.hidden = false;
    var exam = (DATA.exams || []).filter(function (row) { return row.id === examId; })[0] || publishedExams(false)[0];
    var list = section.querySelector('[data-merit-list]');
    if (!exam || !list) return;
    var rows = (DATA.results || []).filter(function (row) { return row.examId === exam.id; });
    var scored = rows.map(function (row) {
      var report = window.Grading.evaluate(row);
      return { row: row, report: report };
    }).filter(function (item) { return item.report && item.report.passed; })
      .sort(function (a, b) {
        return (b.report.gpa - a.report.gpa) || (b.report.total - a.report.total);
      }).slice(0, 3);

    if (!scored.length) {
      list.innerHTML = '<p class="text-[12px] opacity-60">' + esc(t('toppers.empty')) + '</p>';
      return;
    }
    list.innerHTML = scored.map(function (item, index) {
      return '<div class="merit-row">' +
        '<span class="merit-rank">0' + (index + 1) + '</span>' +
        '<div class="merit-person">' +
          '<span class="merit-avatar">' + esc(initials(item.row.name)) + '</span>' +
          '<div style="min-width:0">' +
            '<div class="merit-name">' + esc(item.row.name) + '</div>' +
            '<div class="merit-roll">' + esc(t('search.rollShort')) + ' ' + esc(maskRoll(item.row.roll)) + ' · ' + esc(t('group.' + item.row.group)) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="merit-gpa"><strong>' + window.Grading.formatGpa(item.report.gpa) + '</strong><span>' + esc(t('toppers.gpa')) + '</span></div>' +
      '</div>';
    }).join('');
    refreshIcons();
  }

  /* ------------------------------------------------------- GPA calculator */
  var calcState = { group: 'science' };

  function initCalculator() {
    var card = document.getElementById('gpaCalculator');
    if (!card) return;
    var groupSelect = card.querySelector('#calcGroup');
    var grid = card.querySelector('#calcGrid');
    var optionalSelect = card.querySelector('#calcOptional');
    var resultEl = card.querySelector('#calcGpa');
    var gradeEl = card.querySelector('#calcGrade');
    var resetBtn = card.querySelector('#calcReset');

    function subjects(group) {
      return (DATA.subjects || {})[group] || [];
    }

    function gradeOptions(selected) {
      return (DATA.grading || []).map(function (grade) {
        return '<option value="' + esc(grade.grade) + '"' + (grade.grade === selected ? ' selected' : '') + '>' + esc(grade.grade) + ' · ' + grade.point.toFixed(2) + '</option>';
      }).join('');
    }

    function render() {
      if (!grid) return;
      var previous = {};
      var previousOptional = optionalSelect ? optionalSelect.value : '';
      grid.querySelectorAll('[data-calc-grade]').forEach(function (select) {
        previous[select.getAttribute('data-calc-grade')] = select.value;
      });
      var list = subjects(calcState.group);
      grid.innerHTML = list.map(function (subject, index) {
        var name = lang === 'bn' && subject.nameBn ? subject.nameBn : subject.name;
        return '<div class="calc-row">' +
          '<span class="calc-code">' + esc(subject.code) + '</span>' +
          '<label class="sr-only" for="calcGrade' + index + '">' + esc(name) + '</label>' +
          '<select class="select" id="calcGrade' + index + '" data-calc-grade="' + esc(subject.code) + '">' + gradeOptions(previous[subject.code] || 'A') + '</select>' +
        '</div>';
      }).join('');
      if (optionalSelect) {
        optionalSelect.innerHTML = '<option value="">' + esc(t('calc.none')) + '</option>' + list.map(function (subject) {
          var name = lang === 'bn' && subject.nameBn ? subject.nameBn : subject.name;
          return '<option value="' + esc(subject.code) + '">' + esc(name) + '</option>';
        }).join('');
        if (list.some(function (subject) { return subject.code === previousOptional; })) {
          optionalSelect.value = previousOptional;
        }
      }
      update();
    }

    function update() {
      var grades = card.querySelectorAll('[data-calc-grade]');
      var points = [];
      var codes = [];
      grades.forEach(function (select) {
        var info = (DATA.grading || []).filter(function (grade) { return grade.grade === select.value; })[0] || { point: 0 };
        points.push(info.point);
        codes.push(select.getAttribute('data-calc-grade'));
      });
      var optionalCode = optionalSelect ? optionalSelect.value : '';
      var optionalIndex = optionalCode ? codes.indexOf(optionalCode) : -1;
      var failed = points.some(function (point) { return point === 0; });
      var core = points.filter(function (_, index) { return index !== optionalIndex; });
      var corePoints = core.reduce(function (sum, point) { return sum + point; }, 0);
      var bonus = optionalIndex !== -1 ? Math.max(0, points[optionalIndex] - (Number(CONFIG.optionalSubjectBonusAbove) || 2)) : 0;
      var gpa = failed ? 0 : Math.min(5, (corePoints + bonus) / (core.length || 1));
      gpa = Math.round(gpa * 100) / 100;
      if (resultEl) resultEl.textContent = window.Grading.formatGpa(gpa);
      if (gradeEl) gradeEl.textContent = failed ? 'F' : window.Grading.gpaGrade(gpa);
    }

    if (groupSelect) {
      calcState.group = groupSelect.value || 'science';
      groupSelect.addEventListener('change', function () {
        calcState.group = groupSelect.value;
        render();
      });
    }
    if (grid) grid.addEventListener('change', update);
    if (optionalSelect) optionalSelect.addEventListener('change', update);
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        card.querySelectorAll('[data-calc-grade]').forEach(function (select) { select.value = 'A'; });
        if (optionalSelect) optionalSelect.value = '';
        update();
        toast(t('calc.resetToast'), 'info');
      });
    }
    render();
    document.addEventListener('portal:lang', function () {
      render();
    });
  }

  /* ----------------------------------------------------------- FAQ accordion */
  function initFaq() {
    var faq = document.getElementById('faqList');
    if (!faq) return;
    faq.addEventListener('click', function (event) {
      var button = event.target.closest('.faq-q');
      if (!button) return;
      var panel = button.nextElementSibling;
      var open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      if (open) {
        panel.style.height = panel.scrollHeight + 'px';
        requestAnimationFrame(function () { panel.style.height = '0px'; });
      } else {
        panel.style.height = panel.scrollHeight + 'px';
        panel.addEventListener('transitionend', function handler() {
          panel.style.height = 'auto';
          panel.removeEventListener('transitionend', handler);
        });
      }
    });
  }

  /* ---------------------------------------------------------------- countdown */
  function initCountdown() {
    var nodes = document.querySelectorAll('[data-deadline]');
    if (!nodes.length) return;
    function tick() {
      nodes.forEach(function (node) {
        var target = new Date(node.getAttribute('data-deadline')).getTime();
        if (isNaN(target)) return;
        var diff = target - Date.now();
        var label = document.getElementById('countdownLabel');
        if (diff <= 0) {
          if (label) label.textContent = t('countdown.closed');
          node.querySelectorAll('[data-countdown]').forEach(function (part) { part.textContent = '—'; });
          return;
        }
        var days = Math.floor(diff / 86400000);
        var hours = Math.floor((diff % 86400000) / 3600000);
        var mins = Math.floor((diff % 3600000) / 60000);
        var values = { d: days, h: hours, m: mins };
        Object.keys(values).forEach(function (key) {
          var part = node.querySelector('[data-countdown="' + key + '"]');
          if (part) part.textContent = lang === 'bn' ? toBnDigits(values[key]) : String(values[key]).padStart(2, '0');
        });
      });
    }
    tick();
    setInterval(tick, 60000);
    document.addEventListener('portal:lang', tick);
  }

  /* ------------------------------------------------------------- interaction */
  function initHeader() {
    var header = document.getElementById('siteHeader');
    if (!header) return;
    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initBackToTop() {
    var button = document.getElementById('toTop');
    if (!button) return;
    function check() {
      button.classList.toggle('is-visible', window.scrollY > 620);
    }
    window.addEventListener('scroll', check, { passive: true });
    check();
    button.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initReveal() {
    var items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (el) { observer.observe(el); });
  }

  function initTilt() {
    var scene = document.getElementById('heroScene');
    var card = document.getElementById('searchCard');
    if (!scene || !card) return;
    if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 1024) return;

    var frame = null;
    scene.addEventListener('mousemove', function (event) {
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = null;
        var rect = scene.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width;
        var y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty('--ry', ((x - 0.5) * 9).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - y) * 6).toFixed(2) + 'deg');
        card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
    });
    scene.addEventListener('mouseleave', function () {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  }

  function initParallax() {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var layers = hero.querySelectorAll('.paper, .cap-3d');
    var queued = false;
    function update() {
      queued = false;
      var y = window.scrollY;
      layers.forEach(function (layer, index) {
        var depth = index === 0 ? 0.05 : index === 1 ? 0.09 : 0.03;
        layer.style.setProperty('--plx', (y * -depth).toFixed(1) + 'px');
      });
    }
    window.addEventListener('scroll', function () {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
  }

  function initPhotos() {
    document.querySelectorAll('img[data-fallback]').forEach(function (img) {
      img.addEventListener('error', function () {
        var fallback = img.getAttribute('data-fallback');
        if (fallback && img.getAttribute('src') !== fallback) img.setAttribute('src', fallback);
      });
      img.addEventListener('load', function () { img.classList.add('is-loaded'); });
      if (img.complete) img.classList.add('is-loaded');
    });
    document.querySelectorAll('.photo-fade').forEach(function (img) {
      if (img.complete) img.classList.add('is-loaded');
    });
  }

  function initMarquee() {
    var marquee = document.getElementById('marquee');
    if (!marquee) return;
    var group = marquee.querySelector('.marquee-group');
    if (group && marquee.children.length === 1) {
      var clone = group.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      marquee.appendChild(clone);
    }
  }

  function initWhatsAppTip() {
    var fab = document.getElementById('waFab');
    if (!fab) return;
    var key = 'er.waTip.v1';
    var shown = null;
    try { shown = sessionStorage.getItem(key); } catch (e) {}
    if (shown) return;
    setTimeout(function () {
      fab.classList.add('show-tip');
      setTimeout(function () { fab.classList.remove('show-tip'); }, 5200);
      try { sessionStorage.setItem(key, '1'); } catch (e) {}
    }, 4000);
  }

  function initEvents() {
    document.addEventListener('click', function (event) {
      var themeBtn = event.target.closest('[data-theme-toggle]');
      if (themeBtn) {
        event.preventDefault();
        toggleTheme();
        return;
      }
      var langBtn = event.target.closest('[data-lang-toggle]');
      if (langBtn) {
        event.preventDefault();
        toggleLanguage();
        return;
      }
      var menuBtn = event.target.closest('[data-menu-toggle]');
      if (menuBtn) {
        event.preventDefault();
        var menu = document.getElementById('mobileMenu');
        if (menu && menu.classList.contains('is-open')) closeMenu(); else openMenu();
        return;
      }
      var waBtn = event.target.closest('[data-wa-open]');
      if (waBtn) {
        event.preventDefault();
        var message = waBtn.getAttribute('data-wa-open') || 'Hi, I need help with my exam result';
        openExternal(waLink(message));
        return;
      }
      var socialPlaceholder = event.target.closest('[data-social][aria-disabled="true"]');
      if (socialPlaceholder) {
        event.preventDefault();
        toast(t('social.placeholder'), 'info');
        return;
      }
    });

    document.addEventListener('keydown', function (event) {
      var menu = document.getElementById('mobileMenu');
      if (event.key === 'Escape') {
        if (menu && menu.classList.contains('is-open')) {
          closeMenu();
          return;
        }
      }
      if (menu && menu.classList.contains('is-open')) trapFocus(menu, event);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) closeMenu(false);
    });

    document.querySelectorAll('#mobileMenu a').forEach(function (link) {
      link.addEventListener('click', function () { closeMenu(false); });
    });
  }

  function initAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href || href === '#' || link.hasAttribute('data-no-scroll')) return;
      link.addEventListener('click', function (event) {
        var target = document.querySelector(href);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', href);
      });
    });
  }

  /* ------------------------------------------------------------------- boot */
  function boot() {
    applyTheme(currentTheme(), false);
    applyConfig();
    applyLanguage(lang);
    // applyLanguage re-applies config and icons
    applyStructuredData();
    initHeader();
    initEvents();
    initReveal();
    initTilt();
    initParallax();
    initPhotos();
    initMarquee();
    initBackToTop();
    initSearch();
    initStats();
    initCalculator();
    initFaq();
    initCountdown();
    initWhatsAppTip();
    initAnchors();
    refreshIcons();

    // fade images that finish late
    window.addEventListener('load', function () {
      document.querySelectorAll('img.photo-fade').forEach(function (img) { img.classList.add('is-loaded'); });
      refreshIcons();
    });
  }

  /* Public API */
  window.Portal = {
    t: t,
    esc: esc,
    money: money,
    number: number,
    normalizeDigits: normalizeDigits,
    storageGet: storageGet,
    storageSet: storageSet,
    storageRemove: storageRemove,
    readJSON: readJSON,
    writeJSON: writeJSON,
    formatDate: formatDate,
    formatDateTime: formatDateTime,
    refreshIcons: refreshIcons,
    referenceId: referenceId,
    waLink: waLink,
    openExternal: openExternal,
    toast: toast,
    theme: currentTheme,
    applyTheme: applyTheme,
    toggleTheme: toggleTheme,
    lang: function () { return lang; },
    applyLanguage: applyLanguage,
    toggleLanguage: toggleLanguage,
    toBnDigits: toBnDigits,
    examName: examName,
    examLabel: examLabel,
    publishedExams: publishedExams,
    fillExamSelect: fillExamSelect,
    trapFocus: trapFocus,
    get config() { return CONFIG; },
    get data() { return DATA; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
