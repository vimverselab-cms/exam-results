/* ==========================================================================
   config.js — EDIT THIS FILE ONLY
   --------------------------------------------------------------------------
   Everything an institution normally changes lives here: name, contact
   details, WhatsApp number, service fees, payment numbers, theme/logo paths
   and storage keys. No other file hardcodes these values.
   ========================================================================== */

const CONFIG = {
  /* ---------- identity ---------- */
  institutionName: 'Bidyapeeth Model School & College',
  shortName: 'Bidyapeeth',
  tagline: 'Results, published straight from the exam office.',
  eiin: '10845',
  refPrefix: 'BP',

  /* ---------- contact ---------- */
  whatsappNumber: '8801817807594',          // international format, digits only
  phone: '+880 1817-807594',
  email: 'result@bidyapeeth.edu.bd',
  address: 'House 12, Road 7, Sector 4, Uttara, Dhaka 1230',
  officeHours: 'Saturday–Thursday · 9:00 am – 4:00 pm',
  mapUrl: 'https://maps.google.com/?q=Uttara+Sector+4+Dhaka',

  /* ---------- language ---------- */
  defaultLang: 'bn',                        // "bn" or "en"

  /* ---------- features ---------- */
  showToppers: true,                        // hide the merit list with false
  captcha: true,                            // simple maths check on the search card
  optionalSubjectBonusAbove: 2,             // 4th subject points above this are added

  /* ---------- service fees (BDT) ---------- */
  fees: {
    rescrutinyPerSubject: 150,
    certificate: 300,
    transcript: 500
  },

  /* ---------- manual payment details (shown, never processed here) ---------- */
  payment: {
    bkash: { number: '01817-807594', type: 'Personal' },
    nagad: { number: '01817-807594', type: 'Personal' },
    rocket: { number: '018178075941', type: 'Personal' },
    bank: {
      name: 'Sonali Bank, Uttara Branch',
      account: 'Bidyapeeth Model School & College',
      number: '0123456789012',
      routing: '200261234'
    }
  },

  /* ---------- assets ---------- */
  logo: {
    light: '/assets/img/logo-light.svg',
    dark: '/assets/img/logo-dark.svg'
  },

  /* ---------- localStorage keys (versioned) ---------- */
  storageKeys: {
    theme: 'er.theme.v1',
    lang: 'er.lang.v1',
    lastSearch: 'er.lastSearch.v1',
    student: 'er.student.v1',
    history: 'er.requests.v1',
    recent: 'er.recent.v1'
  },

  /* ---------- social links (paste your page URLs) ---------- */
  social: {
    facebook: '#',
    instagram: '#',
    youtube: '#',
    tiktok: '#'
  }
};

/* Expose for scripts and allow the console to inspect it. */
window.CONFIG = CONFIG;
