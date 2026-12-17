/* ==========================================================================
   results.js — sample exam data for the Result Portal theme
   --------------------------------------------------------------------------
   HOW TO UPDATE
   • Add an exam to `exams`, then add student rows to `results`.
   • Subject codes in `marks` must exist in `subjects[group]`.
   • Mark a 4th/optional subject with `optionalSubject: "126"` (or "" for none).
   • All students below are FICTIONAL. Never publish roll, registration or
     marks unless your institution is legally allowed to publish them.
   • Easier way: admin-tool.html converts a CSV file into this format offline.
   ========================================================================== */

window.EXAM_DATA = {
  exams: [
    {
      id: "ssc-test-2026",
      name: "SSC Test Exam",
      nameBn: "এসএসসি টেস্ট পরীক্ষা",
      year: 2026,
      level: "Secondary",
      published: true,
      publishedAt: "2026-11-10T10:00:00+06:00",
      resultType: "Test Examination",
      board: "Dhaka"
    },
    {
      id: "hsc-test-2026",
      name: "HSC Test Exam",
      nameBn: "এইচএসসি টেস্ট পরীক্ষা",
      year: 2026,
      level: "Higher Secondary",
      published: true,
      publishedAt: "2026-11-12T11:30:00+06:00",
      resultType: "Test Examination",
      board: "Dhaka"
    },
    {
      id: "ssc-test-2025",
      name: "SSC Test Exam",
      nameBn: "এসএসসি টেস্ট পরীক্ষা",
      year: 2025,
      level: "Secondary",
      published: true,
      publishedAt: "2025-11-09T10:00:00+06:00",
      resultType: "Test Examination",
      board: "Dhaka",
      archived: true
    }
  ],

  /* Subjects by group. full = full marks, pass = pass marks. */
  subjects: {
    "science": [
      { code: "101", name: "Bangla", nameBn: "বাংলা", full: 100, pass: 33 },
      { code: "107", name: "English", nameBn: "ইংরেজি", full: 100, pass: 33 },
      { code: "109", name: "Mathematics", nameBn: "গণিত", full: 100, pass: 33 },
      { code: "174", name: "Physics", nameBn: "পদার্থবিজ্ঞান", full: 100, pass: 33 },
      { code: "176", name: "Chemistry", nameBn: "রসায়ন", full: 100, pass: 33 },
      { code: "178", name: "Biology", nameBn: "জীববিজ্ঞান", full: 100, pass: 33 },
      { code: "126", name: "Higher Mathematics", nameBn: "উচ্চতর গণিত", full: 100, pass: 33 },
      { code: "154", name: "ICT", nameBn: "তথ্য ও যোগাযোগ প্রযুক্তি", full: 100, pass: 33 }
    ],
    "business": [
      { code: "101", name: "Bangla", nameBn: "বাংলা", full: 100, pass: 33 },
      { code: "107", name: "English", nameBn: "ইংরেজি", full: 100, pass: 33 },
      { code: "109", name: "Mathematics", nameBn: "গণিত", full: 100, pass: 33 },
      { code: "253", name: "Accounting", nameBn: "হিসাববিজ্ঞান", full: 100, pass: 33 },
      { code: "277", name: "Business Entrepreneurship", nameBn: "ব্যবসায় উদ্যোগ", full: 100, pass: 33 },
      { code: "292", name: "Finance & Banking", nameBn: "ফিন্যান্স ও ব্যাংকিং", full: 100, pass: 33 },
      { code: "286", name: "Production Management", nameBn: "উৎপাদন ব্যবস্থাপনা", full: 100, pass: 33 },
      { code: "154", name: "ICT", nameBn: "তথ্য ও যোগাযোগ প্রযুক্তি", full: 100, pass: 33 }
    ],
    "humanities": [
      { code: "101", name: "Bangla", nameBn: "বাংলা", full: 100, pass: 33 },
      { code: "107", name: "English", nameBn: "ইংরেজি", full: 100, pass: 33 },
      { code: "267", name: "History", nameBn: "ইতিহাস", full: 100, pass: 33 },
      { code: "269", name: "Geography", nameBn: "ভূগোল", full: 100, pass: 33 },
      { code: "271", name: "Civics & Citizenship", nameBn: "পৌরনীতি ও নাগরিকতা", full: 100, pass: 33 },
      { code: "108", name: "Economics", nameBn: "অর্থনীতি", full: 100, pass: 33 },
      { code: "111", name: "Islam & Moral Education", nameBn: "ইসলাম ও নৈতিক শিক্ষা", full: 100, pass: 33 },
      { code: "154", name: "ICT", nameBn: "তথ্য ও যোগাযোগ প্রযুক্তি", full: 100, pass: 33 }
    ]
  },

  /* Board-style grading scale. Add rows in descending `min` order. */
  grading: [
    { min: 80, grade: "A+", point: 5, label: "Outstanding" },
    { min: 70, grade: "A", point: 4, label: "Excellent" },
    { min: 60, grade: "A-", point: 3.5, label: "Very good" },
    { min: 50, grade: "B", point: 3, label: "Good" },
    { min: 40, grade: "C", point: 2, label: "Satisfactory" },
    { min: 33, grade: "D", point: 1, label: "Pass" },
    { min: 0, grade: "F", point: 0, label: "Fail" }
  ],

  /* Sample students — replace with your own published results. */
  results: [
    { examId: "ssc-test-2026", roll: "210101", reg: "26041133", name: "Nusrat Jahan", father: "Md. Nurul Amin", mother: "Shahida Parvin", group: "science", institution: "Bidyapeeth Model School & College", dob: "2010-07-18", optionalSubject: "", marks: { "101": 82, "107": 99, "109": 85, "174": 98, "176": 99, "178": 69, "126": 91, "154": 100 } },
    { examId: "ssc-test-2026", roll: "210102", reg: "26054844", name: "Tanvir Ahmed", father: "Md. Anwar Hossain", mother: "Ayesha Siddika", group: "business", institution: "Bidyapeeth Model School & College", dob: "2009-08-09", optionalSubject: "286", marks: { "101": 88, "107": 87, "109": 80, "253": 83, "277": 96, "292": 77, "286": 79, "154": 98 } },
    { examId: "ssc-test-2026", roll: "210103", reg: "26068555", name: "Sadia Islam", father: "Kamrul Hasan", mother: "Nurjahan Begum", group: "science", institution: "Bidyapeeth Model School & College", dob: "2009-07-03", optionalSubject: "", marks: { "101": 96, "107": 82, "109": 79, "174": 74, "176": 84, "178": 75, "126": 84, "154": 83 } },
    { examId: "ssc-test-2026", roll: "210104", reg: "26082266", name: "Rakib Hasan", father: "Sirajul Haque", mother: "Nurjahan Begum", group: "science", institution: "Bidyapeeth Model School & College", dob: "2010-05-22", optionalSubject: "126", marks: { "101": 85, "107": 92, "109": 71, "174": 80, "176": 86, "178": 75, "126": 100, "154": 97 } },
    { examId: "ssc-test-2026", roll: "210105", reg: "26095977", name: "Mehedi Hasan", father: "Shahidul Islam", mother: "Shirin Sultana", group: "humanities", institution: "Bidyapeeth Model School & College", dob: "2009-01-14", optionalSubject: "111", marks: { "101": 65, "107": 71, "267": 71, "269": 80, "271": 85, "108": 72, "111": 86, "154": 81 } },
    { examId: "ssc-test-2026", roll: "210106", reg: "26109688", name: "Anika Tabassum", father: "Sirajul Haque", mother: "Rokeya Begum", group: "science", institution: "Bidyapeeth Model School & College", dob: "2009-05-04", optionalSubject: "", marks: { "101": 65, "107": 64, "109": 76, "174": 89, "176": 78, "178": 64, "126": 86, "154": 87 } },
    { examId: "ssc-test-2026", roll: "210107", reg: "26123399", name: "Fahim Rahman", father: "Sirajul Haque", mother: "Rokeya Begum", group: "business", institution: "Bidyapeeth Model School & College", dob: "2009-04-18", optionalSubject: "286", marks: { "101": 64, "107": 61, "109": 87, "253": 86, "277": 69, "292": 78, "286": 86, "154": 72 } },
    { examId: "ssc-test-2026", roll: "210108", reg: "26137110", name: "Sumaiya Akter", father: "Md. Saidur Rahman", mother: "Rokeya Begum", group: "science", institution: "Bidyapeeth Model School & College", dob: "2010-05-04", optionalSubject: "126", marks: { "101": 65, "107": 66, "109": 58, "174": 88, "176": 50, "178": 84, "126": 82, "154": 76 } },
    { examId: "ssc-test-2026", roll: "210109", reg: "26150821", name: "Arif Hossain", father: "Md. Nurul Amin", mother: "Rahima Begum", group: "business", institution: "Bidyapeeth Model School & College", dob: "2010-03-27", optionalSubject: "286", marks: { "101": 80, "107": 79, "109": 62, "253": 62, "277": 75, "292": 72, "286": 63, "154": 64 } },
    { examId: "ssc-test-2026", roll: "210110", reg: "26164532", name: "Jannatul Ferdous", father: "Md. Abdul Karim", mother: "Rahima Begum", group: "science", institution: "Bidyapeeth Model School & College", dob: "2009-06-06", optionalSubject: "126", marks: { "101": 78, "107": 67, "109": 60, "174": 59, "176": 66, "178": 69, "126": 64, "154": 78 } },
    { examId: "ssc-test-2026", roll: "210111", reg: "26178243", name: "Rafsan Karim", father: "Moinul Islam", mother: "Rahima Begum", group: "science", institution: "Bidyapeeth Model School & College", dob: "2010-09-26", optionalSubject: "126", marks: { "101": 55, "107": 59, "109": 67, "174": 64, "176": 61, "178": 68, "126": 68, "154": 62 } },
    { examId: "ssc-test-2026", roll: "210112", reg: "26191954", name: "Tasnim Rahman", father: "Md. Abdul Karim", mother: "Nasima Akter", group: "humanities", institution: "Bidyapeeth Model School & College", dob: "2009-04-02", optionalSubject: "", marks: { "101": 51, "107": 75, "267": 51, "269": 55, "271": 75, "108": 53, "111": 75, "154": 59 } },
    { examId: "ssc-test-2026", roll: "210113", reg: "26205665", name: "Nayeem Uddin", father: "Md. Abdul Karim", mother: "Nasima Akter", group: "science", institution: "Bidyapeeth Model School & College", dob: "2010-10-05", optionalSubject: "", marks: { "101": 65, "107": 57, "109": 58, "174": 59, "176": 47, "178": 68, "126": 69, "154": 61 } },
    { examId: "ssc-test-2026", roll: "210114", reg: "26219376", name: "Farhana Yeasmin", father: "Sirajul Haque", mother: "Nasima Akter", group: "business", institution: "Bidyapeeth Model School & College", dob: "2010-12-01", optionalSubject: "", marks: { "101": 60, "107": 63, "109": 50, "253": 59, "277": 48, "292": 58, "286": 64, "154": 68 } },
    { examId: "ssc-test-2026", roll: "210115", reg: "26233087", name: "Sabbir Ahmed", father: "Md. Nurul Amin", mother: "Momena Khatun", group: "science", institution: "Bidyapeeth Model School & College", dob: "2009-12-08", optionalSubject: "", marks: { "101": 43, "107": 39, "109": 45, "174": 45, "176": 41, "178": 43, "126": 46, "154": 44 } },
    { examId: "ssc-test-2026", roll: "210116", reg: "26246798", name: "Mahiya Islam", father: "Md. Rafiqul Islam", mother: "Shahida Parvin", group: "business", institution: "Bidyapeeth Model School & College", dob: "2010-10-12", optionalSubject: "286", marks: { "101": 56, "107": 55, "109": 49, "253": 52, "277": 62, "292": 40, "286": 43, "154": 61 } },
    { examId: "ssc-test-2026", roll: "210117", reg: "26260509", name: "Ashraful Alam", father: "Md. Abdul Karim", mother: "Parvin Akter", group: "science", institution: "Bidyapeeth Model School & College", dob: "2010-04-13", optionalSubject: "126", marks: { "101": 46, "107": 36, "109": 35, "174": 56, "176": 46, "178": 54, "126": 49, "154": 57 } },
    { examId: "ssc-test-2026", roll: "210118", reg: "26274220", name: "Raisa Noor", father: "Moinul Islam", mother: "Shirin Sultana", group: "science", institution: "Bidyapeeth Model School & College", dob: "2009-10-23", optionalSubject: "126", marks: { "101": 44, "107": 38, "109": 38, "174": 54, "176": 33, "178": 49, "126": 53, "154": 55 } },
    { examId: "ssc-test-2026", roll: "210119", reg: "26287931", name: "Tahmid Chowdhury", father: "Abul Kalam Azad", mother: "Rahima Begum", group: "humanities", institution: "Bidyapeeth Model School & College", dob: "2009-10-03", optionalSubject: "111", marks: { "101": 26, "107": 22, "267": 26, "269": 30, "271": 21, "108": 18, "111": 28, "154": 29 } },
    { examId: "ssc-test-2026", roll: "210120", reg: "26301642", name: "Farzana Akter", father: "Md. Anwar Hossain", mother: "Salma Khatun", group: "science", institution: "Bidyapeeth Model School & College", dob: "2009-09-03", optionalSubject: "", marks: { "101": 40, "107": 28, "109": 33, "174": 31, "176": 27, "178": 32, "126": 28, "154": 21 } },
    { examId: "hsc-test-2026", roll: "220101", reg: "26441133", name: "Rifat Mahmud", father: "Sirajul Haque", mother: "Rahima Begum", group: "science", institution: "Bidyapeeth Model School & College", dob: "2008-08-01", optionalSubject: "126", marks: { "101": 76, "107": 100, "109": 100, "174": 96, "176": 96, "178": 100, "126": 100, "154": 100 } },
    { examId: "hsc-test-2026", roll: "220102", reg: "26454844", name: "Sanjida Haque", father: "Md. Anwar Hossain", mother: "Shirin Sultana", group: "business", institution: "Bidyapeeth Model School & College", dob: "2007-06-12", optionalSubject: "", marks: { "101": 95, "107": 90, "109": 91, "253": 86, "277": 78, "292": 84, "286": 87, "154": 77 } },
    { examId: "hsc-test-2026", roll: "220103", reg: "26468555", name: "Zahid Hasan", father: "Lutfar Rahman", mother: "Rehana Begum", group: "science", institution: "Bidyapeeth Model School & College", dob: "2008-02-19", optionalSubject: "126", marks: { "101": 73, "107": 89, "109": 87, "174": 77, "176": 92, "178": 87, "126": 88, "154": 69 } },
    { examId: "hsc-test-2026", roll: "220104", reg: "26482266", name: "Nabila Sultana", father: "Md. Jahangir Alam", mother: "Nurjahan Begum", group: "science", institution: "Bidyapeeth Model School & College", dob: "2008-04-06", optionalSubject: "126", marks: { "101": 80, "107": 85, "109": 94, "174": 69, "176": 79, "178": 92, "126": 75, "154": 84 } },
    { examId: "hsc-test-2026", roll: "220105", reg: "26495977", name: "Sajid Hossain", father: "Moinul Islam", mother: "Rokeya Begum", group: "humanities", institution: "Bidyapeeth Model School & College", dob: "2007-10-16", optionalSubject: "111", marks: { "101": 75, "107": 78, "267": 89, "269": 90, "271": 74, "108": 84, "111": 77, "154": 73 } },
    { examId: "hsc-test-2026", roll: "220106", reg: "26509688", name: "Tania Begum", father: "Md. Saidur Rahman", mother: "Nurjahan Begum", group: "science", institution: "Bidyapeeth Model School & College", dob: "2008-11-21", optionalSubject: "126", marks: { "101": 72, "107": 62, "109": 66, "174": 68, "176": 75, "178": 70, "126": 82, "154": 66 } },
    { examId: "hsc-test-2026", roll: "220107", reg: "26523399", name: "Rashed Khan", father: "Shahidul Islam", mother: "Rehana Begum", group: "business", institution: "Bidyapeeth Model School & College", dob: "2008-05-14", optionalSubject: "286", marks: { "101": 84, "107": 77, "109": 68, "253": 82, "277": 84, "292": 66, "286": 75, "154": 77 } },
    { examId: "hsc-test-2026", roll: "220108", reg: "26537110", name: "Mitu Akter", father: "Md. Jahangir Alam", mother: "Momena Khatun", group: "science", institution: "Bidyapeeth Model School & College", dob: "2008-10-22", optionalSubject: "126", marks: { "101": 67, "107": 58, "109": 67, "174": 62, "176": 58, "178": 77, "126": 83, "154": 58 } },
    { examId: "hsc-test-2026", roll: "220109", reg: "26550821", name: "Omar Faruk", father: "Md. Anwar Hossain", mother: "Nasima Akter", group: "business", institution: "Bidyapeeth Model School & College", dob: "2008-07-11", optionalSubject: "286", marks: { "101": 65, "107": 65, "109": 55, "253": 54, "277": 63, "292": 74, "286": 69, "154": 76 } },
    { examId: "hsc-test-2026", roll: "220110", reg: "26564532", name: "Ishrat Jahan", father: "Md. Saidur Rahman", mother: "Rokeya Begum", group: "science", institution: "Bidyapeeth Model School & College", dob: "2007-10-04", optionalSubject: "", marks: { "101": 65, "107": 71, "109": 71, "174": 67, "176": 65, "178": 52, "126": 60, "154": 70 } },
    { examId: "hsc-test-2026", roll: "220111", reg: "26578243", name: "Foysal Ahmed", father: "Md. Abdul Karim", mother: "Nurjahan Begum", group: "science", institution: "Bidyapeeth Model School & College", dob: "2008-11-06", optionalSubject: "126", marks: { "101": 67, "107": 67, "109": 63, "174": 52, "176": 62, "178": 55, "126": 54, "154": 56 } },
    { examId: "hsc-test-2026", roll: "220112", reg: "26591954", name: "Rima Das", father: "Md. Jahangir Alam", mother: "Nurjahan Begum", group: "humanities", institution: "Bidyapeeth Model School & College", dob: "2008-04-20", optionalSubject: "", marks: { "101": 58, "107": 63, "267": 59, "269": 58, "271": 48, "108": 48, "111": 55, "154": 61 } },
    { examId: "hsc-test-2026", roll: "220113", reg: "26605665", name: "Mizanur Rahman", father: "Shahidul Islam", mother: "Shahida Parvin", group: "science", institution: "Bidyapeeth Model School & College", dob: "2007-11-20", optionalSubject: "", marks: { "101": 54, "107": 55, "109": 67, "174": 44, "176": 50, "178": 61, "126": 49, "154": 62 } },
    { examId: "hsc-test-2026", roll: "220114", reg: "26619376", name: "Priya Roy", father: "Md. Saidur Rahman", mother: "Nurjahan Begum", group: "business", institution: "Bidyapeeth Model School & College", dob: "2007-10-20", optionalSubject: "", marks: { "101": 55, "107": 53, "109": 47, "253": 47, "277": 43, "292": 39, "286": 60, "154": 61 } },
    { examId: "hsc-test-2026", roll: "220115", reg: "26633087", name: "Shafin Mahmud", father: "Sirajul Haque", mother: "Nasima Akter", group: "science", institution: "Bidyapeeth Model School & College", dob: "2007-05-04", optionalSubject: "126", marks: { "101": 47, "107": 22, "109": 27, "174": 34, "176": 26, "178": 38, "126": 35, "154": 41 } },
    { examId: "hsc-test-2026", roll: "220116", reg: "26646798", name: "Labiba Rahman", father: "Md. Jahangir Alam", mother: "Shirin Sultana", group: "business", institution: "Bidyapeeth Model School & College", dob: "2008-04-16", optionalSubject: "", marks: { "101": 35, "107": 27, "109": 37, "253": 32, "277": 19, "292": 25, "286": 35, "154": 39 } }
  ]
};
