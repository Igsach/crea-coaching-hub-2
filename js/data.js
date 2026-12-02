/* =========================================================
   CREA COACHING HUB — Central Academic Data & Configuration
   Note: All student results, faculty profiles, batch dates,
   and contact numbers below are realistic demonstration data.
   ========================================================= */

const SITE_CONFIG = {
  brandName: "Crea Coaching Hub",
  tagline: "Your Ambition. Our Guidance. Your Success.",
  // Configurable Demo WhatsApp Number (Country code + 10 digits, no '+')
  whatsappNumber: "919876543210",
  displayPhone: "+91 98765 43210 (Demo)",
  email: "admissions@creacoachinghub.edu.in",
  address: "3rd Floor, Academic Plaza, Fergusson College Road, Pune, Maharashtra 411004 (Demo Campus)",
  brochurePath: "assets/Crea-Coaching-Hub-Brochure-2026.pdf",
  officeHours: "Monday – Saturday: 8:00 AM – 8:00 PM | Sunday: 9:30 AM – 4:00 PM"
};

const STATS_DATA = [
  { value: "18,500", suffix: "+", label: "Students Trained" },
  { value: "3,420", suffix: "+", label: "Successful Selections" },
  { value: "45", suffix: "+", label: "Expert Faculty Members" },
  { value: "7", suffix: "", label: "Flagship Exam Programs" }
];

const FACULTY_DATA = [
  {
    id: "fac-1",
    name: "Dr. Arvind Kulkarni",
    subject: "Physics (JEE & MHT-CET)",
    department: "Engineering & Medical",
    qualification: "Ph.D. in Applied Physics, IIT Bombay",
    experience: "16+ Years Teaching Experience",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    bio: "Specializes in Mechanics, Electrodynamics, and visual problem-solving frameworks that simplify JEE Advanced and MHT-CET numericals."
  },
  {
    id: "fac-2",
    name: "Prof. Meenakshi Deshmukh",
    subject: "Chemistry (Organic & Physical)",
    department: "Engineering & Medical",
    qualification: "M.Sc. Chemistry (Gold Medalist), SPPU",
    experience: "13+ Years Teaching Experience",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    bio: "Known for reaction-mechanism mastery and NCERT line-by-line precision for NEET and JEE Main aspirants."
  },
  {
    id: "fac-3",
    name: "Dr. Siddharth Joshi",
    subject: "Biology (Botany & Zoology)",
    department: "Engineering & Medical",
    qualification: "MBBS, B.J. Government Medical College",
    experience: "11+ Years Teaching Experience",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
    bio: "Mentors NEET medical aspirants using clinical correlations, high-retention diagrams, and assertion-reason drills."
  },
  {
    id: "fac-4",
    name: "Prof. Rajeshwar Patil",
    subject: "Mathematics (JEE & MHT-CET)",
    department: "Engineering & Medical",
    qualification: "M.Tech, VNIT Nagpur",
    experience: "14+ Years Teaching Experience",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    bio: "Focuses on Calculus, Coordinate Geometry, and time-saving shortcut heuristics tailored for competitive speed exams."
  },
  {
    id: "fac-5",
    name: "Prof. Vikramaditya Nair",
    subject: "Indian Polity, Governance & Ethics",
    department: "Civil Services",
    qualification: "M.A. Political Science, JNU | Ex-UPSC Interview Panelist",
    experience: "15+ Years Teaching Experience",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
    bio: "Guides UPSC and MPSC aspirants through constitutional analysis, Mains answer structuring, and personality test mentorship."
  },
  {
    id: "fac-6",
    name: "Prof. Snehalata Gokhale",
    subject: "History, Geography & Maharashtra GS",
    department: "Civil Services",
    qualification: "M.A. History, NET-JRF Qualified",
    experience: "12+ Years Teaching Experience",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    bio: "Bilingual mentor for MPSC Rajyaseva & Combined exams with deep command over state-specific geography and socio-economic history."
  },
  {
    id: "fac-7",
    name: "Prof. Amitabh Sharma",
    subject: "Quantitative Aptitude & Data Interpretation",
    department: "Banking & Govt",
    qualification: "MBA Finance | Former Probationary Officer (SBI)",
    experience: "10+ Years Teaching Experience",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    bio: "Trains IBPS, SBI, RBI, and SSC candidates in high-speed arithmetic, Vedic approximations, and DI caselets."
  },
  {
    id: "fac-8",
    name: "Prof. Kavita Iyer",
    subject: "Logical Reasoning & English Language",
    department: "Banking & Govt",
    qualification: "M.A. English Literature, Mumbai University",
    experience: "9+ Years Teaching Experience",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
    bio: "Specializes in puzzle-solving strategies, reading comprehension accuracy, and descriptive writing for Banking and SSC Tier-II."
  }
];

const COURSES_DATA = [
  {
    id: "mht-cet",
    title: "MHT-CET (PCM & PCB)",
    shortTitle: "MHT-CET",
    category: "Engineering & Medical",
    badge: "Most Popular",
    mode: "Classroom + Hybrid",
    duration: "1 Year / 2 Years",
    nextBatch: "15 December 2026",
    eligibility: "Class 11, Class 12 & Dropper students from Maharashtra State Board or CBSE.",
    shortDesc: "Intensive state-level entrance preparation targeting COEP, VJTI, ICT, and top Maharashtra Engineering & Pharmacy colleges.",
    overview: "Our MHT-CET program is engineered specifically around the Maharashtra State Board textbook alignment and CBT (Computer-Based Test) exam temperament. Students receive structured daily practice problems (DPPs), speed-accuracy workshops, and 45+ full-length mock CBTs.",
    syllabus: [
      { module: "Physics (Class 11 & 12 HSC Focus)", topics: "Rotational Dynamics, Thermodynamics, Wave Optics, Electrostatics, Current Electricity, Magnetic Materials, Electromagnetic Induction, Dual Nature of Radiation, Semiconductors." },
      { module: "Chemistry (Physical, Organic & Inorganic)", topics: "Solid State, Solutions, Ionic Equilibria, Chemical Thermodynamics, Electrochemistry, Coordination Compounds, Aldehydes-Ketones, Amines, Biomolecules." },
      { module: "Mathematics (PCM Track)", topics: "Mathematical Logic, Matrices, Trigonometric Functions, Vectors, 3D Geometry, Differentiation, Integration, Differential Equations, Probability Distribution." },
      { module: "Biology (PCB Track)", topics: "Reproduction in Lower & Higher Plants/Animals, Inheritance & Variation, Molecular Basis of Inheritance, Biotechnology, Human Health & Diseases, Ecosystems." }
    ],
    methodology: [
      "Concept-first classroom lectures strictly synchronized with HSC Board & CET weightage.",
      "Weekly CBT (Computer-Based Test) lab sessions simulating real exam pressure.",
      "Dedicated 1-on-1 doubt resolution clinics every Saturday.",
      "Formula handbooks, chapter-wise PYQ banks (2018–2026), and error-log tracking."
    ],
    facultyIds: ["fac-1", "fac-2", "fac-4", "fac-3"],
    batches: [
      { name: "CET-2027 2-Year Integrated", start: "15 Dec 2026", timing: "4:30 PM – 7:30 PM (Mon–Sat)", mode: "Offline / Hybrid", status: "Admissions Open" },
      { name: "CET-2027 Crash & Rank Booster", start: "05 Jan 2027", timing: "8:00 AM – 11:30 AM (Daily)", mode: "Offline + Live Online", status: "Filling Fast" }
    ],
    benefits: [
      "45+ Full-Length CBT Mock Tests with Percentile Analytics",
      "Printed State-Board Aligned Modules & Formula Compendium",
      "CAP Round College Preference & Counselling Guidance",
      "Recorded Backup Lectures for Revision"
    ],
    faqs: [
      { q: "Does this batch cover HSC Class 12 Board preparation as well?", a: "Yes. Our MHT-CET curriculum aligns seamlessly with Maharashtra HSC Board theory, derivations, and numericals so students excel in both." },
      { q: "Can PCB students join the same batch?", a: "Physics and Chemistry sessions are shared, while Mathematics (PCM) and Biology (PCB) run in dedicated parallel tracks." }
    ]
  },
  {
    id: "jee",
    title: "JEE Main & Advanced",
    shortTitle: "JEE Main & Adv",
    category: "Engineering & Medical",
    badge: "IIT / NIT Track",
    mode: "Classroom + Live Online",
    duration: "1 Year / 2 Years",
    nextBatch: "20 December 2026",
    eligibility: "Class 11, Class 12 & 12th Passed (Repeater) students aiming for IITs, NITs, and IIITs.",
    shortDesc: "Deep analytical training in Physics, Chemistry, and Mathematics by IIT & NIT alumni for top national engineering ranks.",
    overview: "Designed for students targeting premier IITs, NITs, and IIITs, the JEE Main & Advanced program builds first-principles mastery. We progress systematically from foundational NCERT concepts to multi-concept JEE Advanced problem sets, backed by All-India Test Series benchmarking.",
    syllabus: [
      { module: "Physics", topics: "Kinematics, Laws of Motion, Work-Energy-Power, Rotational Motion, Gravitation, Fluid Mechanics, SHM & Waves, Heat & Thermodynamics, Electrostatics, Magnetism, EMI, Optics, Modern Physics." },
      { module: "Chemistry", topics: "Mole Concept, Atomic Structure, Chemical Bonding, Equilibrium, Kinetics, GOC & Isomerism, Hydrocarbons, Carbonyls, Coordination Chemistry, Metallurgy, Block Chemistry." },
      { module: "Mathematics", topics: "Quadratic Equations, Complex Numbers, Sequences & Series, Permutations & Combinations, Binomial Theorem, Matrices & Determinants, Conic Sections, Differential & Integral Calculus, Vectors & 3D." }
    ],
    methodology: [
      "Tiered Graded Sheet System (Level 1 Foundation -> Level 2 JEE Main -> Level 3 JEE Advanced).",
      "Bi-weekly cumulative review tests matching NTA CBT interface.",
      "Small batch size (max 45 students) ensuring personalized faculty attention.",
      "Dedicated rank-improvement mentorship for top-percentile aspirants."
    ],
    facultyIds: ["fac-1", "fac-2", "fac-4"],
    batches: [
      { name: "JEE-2028 Two-Year Foundation", start: "20 Dec 2026", timing: "4:00 PM – 7:30 PM (Mon–Sat)", mode: "Classroom", status: "Admissions Open" },
      { name: "JEE-2027 Repeater / Dropper Batch", start: "10 Jan 2027", timing: "8:30 AM – 1:30 PM (Mon–Sat)", mode: "Classroom + Hybrid", status: "Filling Fast" }
    ],
    benefits: [
      "Mentorship by IIT & NIT Alumni Faculty",
      "60+ NTA-Pattern Mock Tests with Question-Wise Time Analysis",
      "24x7 Digital Doubt Support & Printed 18-Booklet Study Set",
      "JoSAA Counselling & Branch Selection Workshops"
    ],
    faqs: [
      { q: "Is JEE Advanced covered from Day 1?", a: "We build conceptual clarity at the JEE Main level first in each chapter and progressively transition into JEE Advanced multi-concept problems." },
      { q: "Are scholarships available for JEE batches?", a: "Yes, students can appear for the Crea National Admission & Scholarship Test (CNAST) for up to 75% tuition fee scholarship." }
    ]
  },
  {
    id: "neet",
    title: "NEET (UG) Medical",
    shortTitle: "NEET (UG)",
    category: "Engineering & Medical",
    badge: "AIIMS / MBBS Focus",
    mode: "Classroom + Hybrid",
    duration: "1 Year / 2 Years",
    nextBatch: "18 December 2026",
    eligibility: "Class 11, Class 12 & Repeater students with PCB aiming for MBBS, BDS, and AYUSH seats.",
    shortDesc: "NCERT-anchored medical entrance coaching with doctor-led Biology classes and intensive OMR testing discipline.",
    overview: "Scoring 650+ in NEET requires razor-sharp NCERT command, zero-silly-mistake OMR habits, and conceptual speed in Physics and Chemistry. Our NEET program combines doctor-led Biology instruction with structured daily NCERT drills and 50+ full-syllabus OMR tests.",
    syllabus: [
      { module: "Biology (360 Marks Focus)", topics: "Diversity in Living World, Structural Organisation, Cell Structure, Plant & Human Physiology, Genetics & Evolution, Biotechnology, Human Welfare, Ecology & Environment." },
      { module: "Chemistry (180 Marks Focus)", topics: "Physical Chemistry Numericals, Complete NCERT Inorganic Chemistry Trends, Organic Named Reactions & Biomolecules." },
      { module: "Physics (180 Marks Focus)", topics: "High-Yield Mechanics, Thermodynamics, Electrostatics, Current Electricity, Optics, Modern Physics & Semiconductor Electronics." }
    ],
    methodology: [
      "Line-by-line NCERT mapping with Statement-based and Assertion-Reason question banks.",
      "Weekly offline OMR test series with exact 3-hour 20-minute exam discipline.",
      "Special 'Physics for Medicos' bridge workshops to remove numerical anxiety.",
      "Individual mentor tracking every student's accuracy vs. attempt ratio."
    ],
    facultyIds: ["fac-3", "fac-2", "fac-1"],
    batches: [
      { name: "NEET-2028 Two-Year Medical Batch", start: "18 Dec 2026", timing: "4:15 PM – 7:30 PM (Mon–Sat)", mode: "Classroom", status: "Admissions Open" },
      { name: "NEET-2027 Repeater Intensive", start: "04 Jan 2027", timing: "8:00 AM – 1:00 PM (Mon–Sat)", mode: "Classroom", status: "Admissions Open" }
    ],
    benefits: [
      "Taught by MBBS Doctors & Senior NEET Subject Specialists",
      "50+ Offline OMR Mock Tests + Grand Test Series",
      "NCERT Diagram & Flashcard Revision Booklets",
      "Parent-Mentor Monthly Progress Reviews"
    ],
    faqs: [
      { q: "How is Biology taught differently at Crea Coaching Hub?", a: "Biology carries 50% of NEET marks; our medical faculty use visual anatomy models, NCERT line-decode sheets, and rapid recall quizzes after every lecture." },
      { q: "Do you provide separate help for students weak in Physics?", a: "Yes, we run mandatory Basic Mathematics & Vector bridge sessions in the first 3 weeks before starting core Physics." }
    ]
  },
  {
    id: "upsc",
    title: "UPSC Civil Services (IAS / IPS)",
    shortTitle: "UPSC CSE",
    category: "Civil Services",
    badge: "GS + CSAT + Mains",
    mode: "Classroom + Live Online",
    duration: "12 – 18 Months",
    nextBatch: "05 January 2027",
    eligibility: "Graduates or Final-Year Undergraduate students from any recognized university.",
    shortDesc: "Comprehensive Prelims, Mains, CSAT, Essay, and Interview guidance with daily current affairs and answer-writing evaluation.",
    overview: "Cracking the UPSC Civil Services Examination demands analytical maturity, disciplined writing, and integrated Prelims-cum-Mains preparation. Our 360-degree Foundation Program covers GS Papers I–IV, CSAT, Essay, and Daily Editorial Analysis with 48-hour Mains answer evaluation.",
    syllabus: [
      { module: "Prelims GS & CSAT", topics: "Indian Polity, Modern & Ancient History, Indian & World Geography, Economy, Environment & Ecology, Science & Tech, Current Events, Reading Comprehension & Aptitude." },
      { module: "Mains GS I, II, III & IV", topics: "Society & Culture, Governance & International Relations, Economic Development & Internal Security, Ethics, Integrity & Case Studies." },
      { module: "Essay & Personality Test", topics: "Philosophical & Socio-Economic Essay Frameworks, DAF Analysis, Mock Interview Boards with Former Civil Servants." }
    ],
    methodology: [
      "Integrated NCERT Foundation (first 45 days) followed by standard reference synthesis.",
      "Daily 2-question Mains Answer Writing with line-by-line mentor feedback.",
      "Weekly Current Affairs Magazine covering The Hindu, Indian Express, and PIB.",
      "Dedicated Prelims Test Series (35 Tests) and Mains Test Series (24 Tests)."
    ],
    facultyIds: ["fac-5", "fac-6"],
    batches: [
      { name: "UPSC CSE 2027–28 Integrated Foundation", start: "05 Jan 2027", timing: "9:00 AM – 12:30 PM (Mon–Fri)", mode: "Classroom + Live", status: "Admissions Open" },
      { name: "Working Professionals Weekend Batch", start: "10 Jan 2027", timing: "Sat–Sun: 9:00 AM – 4:30 PM", mode: "Hybrid", status: "Filling Fast" }
    ],
    benefits: [
      "48-Hour Guaranteed Mains Answer Copy Evaluation",
      "Monthly Current Affairs Compilations & Budget/Survey Specials",
      "1-on-1 Personal Mentorship & Study Timetable Calibration",
      "Access to Quiet On-Campus Reading Room & Library"
    ],
    faqs: [
      { q: "Can college students join while pursuing graduation?", a: "Yes, our Weekend and Evening Foundation tracks are tailored for 2nd and 3rd-year undergraduates." },
      { q: "Is CSAT included in the Foundation course?", a: "Yes, complete CSAT Quantitative, Reasoning, and Reading Comprehension modules are built into the program." }
    ]
  },
  {
    id: "mpsc",
    title: "MPSC Rajyaseva & Combined",
    shortTitle: "MPSC",
    category: "Civil Services",
    badge: "Bilingual Batch",
    mode: "Classroom + Live Online",
    duration: "10 – 12 Months",
    nextBatch: "08 January 2027",
    eligibility: "Graduates & Final-Year students preparing for Deputy Collector, DySP, PSI, STI, ASO posts.",
    shortDesc: "Updated descriptive & objective pattern preparation in Marathi & English with dedicated Maharashtra GK and state current affairs.",
    overview: "Tailored for Maharashtra's premier administrative posts, our MPSC program aligns strictly with the latest MPSC Rajyaseva descriptive syllabus and Group B/C Combined objective pattern. Classes are delivered bilingually (Marathi & English) with crisp state-focused notes.",
    syllabus: [
      { module: "Maharashtra History, Geography & Economy", topics: "Social Reformers of Maharashtra, Physiography, River Basins, State Budget, Agriculture, Cooperative Movement & Panchayati Raj." },
      { module: "Polity, Science & Environment", topics: "Indian Constitution, State Administration, General Science, Biodiversity, Remote Sensing & Disaster Management." },
      { module: "Marathi & English Language + CSAT", topics: "Grammar, Precis Writing, Translation, Essay Drafting, Comprehension, and Analytical Reasoning." }
    ],
    methodology: [
      "Bilingual teaching with separate Marathi and English printed study material.",
      "Dedicated Maharashtra State Board & YCMOU reference synthesis.",
      "Weekly objective + descriptive answer-writing practice tests.",
      "Guidance sessions by recently selected Deputy Collectors and PSI officers."
    ],
    facultyIds: ["fac-6", "fac-5"],
    batches: [
      { name: "MPSC Rajyaseva Integrated 2027", start: "08 Jan 2027", timing: "8:30 AM – 11:30 AM (Mon–Sat)", mode: "Offline + Online", status: "Admissions Open" },
      { name: "MPSC Combined (PSI / STI / ASO)", start: "15 Jan 2027", timing: "5:00 PM – 8:00 PM (Mon–Sat)", mode: "Offline + Online", status: "Admissions Open" }
    ],
    benefits: [
      "Updated Syllabus Coverage (Descriptive + Objective Pattern)",
      "Monthly Maharashtra Current Affairs Digest (Marathi & English)",
      "40+ Topic-Wise & Full-Length Mock Tests",
      "Interview & Physical Test Guidance for PSI Aspirants"
    ],
    faqs: [
      { q: "Are study notes available in Marathi?", a: "Yes, students can choose either Marathi or English medium study material at the time of admission." },
      { q: "Does the batch cover both Prelims and Mains?", a: "Yes, both Rajyaseva and Combined programs are fully integrated Prelims + Mains + Interview batches." }
    ]
  },
  {
    id: "banking",
    title: "Banking Exams (IBPS / SBI / RBI)",
    shortTitle: "Banking Exams",
    category: "Banking & Govt",
    badge: "Fast-Track 6 Months",
    mode: "Classroom + Online",
    duration: "6 Months",
    nextBatch: "12 December 2026",
    eligibility: "Graduates from any stream aspiring for SBI PO/Clerk, IBPS PO/Clerk, RRB, and RBI Assistant.",
    shortDesc: "High-speed Quantitative Aptitude, Reasoning Puzzles, English, Banking Awareness, and Mock Interviews for banking careers.",
    overview: "Banking examinations are a test of speed, accuracy, and smart question selection. Our 6-month structured program transforms beginners into confident test-takers with daily speed drills, computer lab mock tests, and former-banker interview panels.",
    syllabus: [
      { module: "Quantitative Aptitude & DI", topics: "Simplification, Number Series, Quadratic Equations, Arithmetic Word Problems, Caselet & Pie/Bar Data Interpretation." },
      { module: "Reasoning Ability", topics: "Seating Arrangements, Floor & Box Puzzles, Syllogism, Inequalities, Blood Relations, Coding-Decoding, Machine Input-Output." },
      { module: "English & Banking Awareness", topics: "Reading Comprehension, Cloze Test, Para Jumbles, Error Spotting, RBI Monetary Policy, Financial Awareness & Static GK." }
    ],
    methodology: [
      "Daily 30-minute calculation & puzzle speed-booster drills.",
      "60+ sectional and full-length online CBT tests with live rank boards.",
      "Dedicated Descriptive English & Letter Writing sessions for PO Mains.",
      "Mock interviews conducted by retired SBI & nationalized bank managers."
    ],
    facultyIds: ["fac-7", "fac-8"],
    batches: [
      { name: "Banking Foundation (SBI + IBPS + RRB)", start: "12 Dec 2026", timing: "9:00 AM – 11:30 AM (Mon–Sat)", mode: "Classroom + Live", status: "Admissions Open" },
      { name: "Evening Banking Fast-Track", start: "05 Jan 2027", timing: "6:00 PM – 8:30 PM (Mon–Sat)", mode: "Hybrid", status: "Filling Fast" }
    ],
    benefits: [
      "Taught by Former Bank PO & Aptitude Specialists",
      "Free Access to Online CBT Practice Portal for 1 Year",
      "Weekly Banking & Financial Current Affairs PDFs",
      "Dedicated GD & Personal Interview Preparation"
    ],
    faqs: [
      { q: "Is this course suitable for non-math background graduates?", a: "Absolutely. We begin from foundational arithmetic basics before introducing shortcut techniques." },
      { q: "Does one batch cover both Clerk and PO exams?", a: "Yes, we cover Prelims to Mains level for both Clerical and Probationary Officer cadres." }
    ]
  },
  {
    id: "ssc",
    title: "SSC & Government Exams",
    shortTitle: "SSC & Govt",
    category: "Banking & Govt",
    badge: "CGL / CHSL / RRB",
    mode: "Classroom + Online",
    duration: "6 – 8 Months",
    nextBatch: "22 December 2026",
    eligibility: "12th Pass (CHSL/MTS) & Graduates (CGL/CPO/Railways) aiming for Central Government posts.",
    shortDesc: "Complete Tier-I & Tier-II coaching for SSC CGL, CHSL, CPO, and Railway NTPC with Advanced Maths & General Studies.",
    overview: "Prepare for prestigious central government roles in Income Tax, Excise, Ministries, and Indian Railways. Our SSC & Govt Exams program delivers balanced mastery over Arithmetic, Advance Maths (Geometry/Trigonometry/Algebra), English, Reasoning, and General Awareness.",
    syllabus: [
      { module: "Quantitative Aptitude (Arithmetic + Advance)", topics: "Percentage, Ratio, Profit-Loss, Time & Work, Algebra, Geometry, Mensuration 2D/3D, Trigonometry, Coordinate Geometry, Statistics." },
      { module: "General Intelligence & English", topics: "Verbal & Non-Verbal Reasoning, Vocabulary Mastery, Active-Passive, Direct-Indirect, Idioms, Grammar Rules & Comprehension." },
      { module: "General Awareness & Computer Knowledge", topics: "Static GK, History, Polity, Geography, General Science, Current Affairs, and Tier-II Computer Proficiency." }
    ],
    methodology: [
      "Complete coverage of last 10 years' TCS-pattern SSC PYQs.",
      "Weekly Tier-I & Tier-II CBT simulation exams.",
      "Dedicated Vocabulary & Static GK daily revision capsules.",
      "Computer Knowledge & Typing Test awareness sessions for Tier-II."
    ],
    facultyIds: ["fac-7", "fac-8", "fac-6"],
    batches: [
      { name: "SSC CGL & CHSL Comprehensive 2027", start: "22 Dec 2026", timing: "11:00 AM – 1:30 PM (Mon–Sat)", mode: "Classroom", status: "Admissions Open" },
      { name: "SSC + Railway NTPC Combo Batch", start: "12 Jan 2027", timing: "5:30 PM – 8:00 PM (Mon–Sat)", mode: "Classroom + Online", status: "Admissions Open" }
    ],
    benefits: [
      "TCS-Pattern Updated Question Banks & Printed Modules",
      "50+ Full-Length Tier-I & Tier-II Mock Tests",
      "Special Advance Maths Doubt Sessions",
      "1-Year Validity on Recorded Revision Portal"
    ],
    faqs: [
      { q: "Are SSC Tier-II Computer & Statistics topics included?", a: "Yes, our syllabus is 100% aligned with the revised SSC CGL Tier-II exam pattern including Computer Knowledge and Statistics." },
      { q: "Can 12th pass students enroll?", a: "Yes, 12th pass students can prepare for SSC CHSL, MTS, and Railway exams right away." }
    ]
  }
];

const TOPPERS_DATA = [
  { name: "Aarav Deshpande", exam: "MHT-CET 2026 (PCM)", score: "99.94 Percentile", year: "2026", category: "Engineering & Medical", college: "Admitted to COEP Technological University", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80", quote: "Weekly CBT mocks removed all exam-day panic." },
  { name: "Ananya Kulkarni", exam: "NEET (UG) 2026", score: "695 / 720 (AIR 412)", year: "2026", category: "Engineering & Medical", college: "Admitted to Seth GS Medical College (KEM)", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80", quote: "Line-by-line NCERT Biology drills helped me score 355/360." },
  { name: "Rohan Mahajan", exam: "JEE Main 2026", score: "99.72 Percentile", year: "2026", category: "Engineering & Medical", college: "Qualified for IIT Bombay (Mechanical)", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80", quote: "Dr. Kulkarni's Physics clinics built my core problem-solving confidence." },
  { name: "Priyanka Jadhav", exam: "UPSC CSE 2025", score: "AIR 148", year: "2025", category: "Civil Services", college: "Recommended for Indian Police Service", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80", quote: "48-hour Mains answer feedback transformed my GS Paper II & IV scores." },
  { name: "Omkar Shinde", exam: "MPSC Rajyaseva 2025", score: "State Rank 11", year: "2025", category: "Civil Services", college: "Selected as Deputy Collector", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80", quote: "Bilingual notes and Maharashtra GS workshops gave me a decisive edge." },
  { name: "Neha Verma", exam: "SBI PO 2025", score: "Final Selection (Rank 64)", year: "2025", category: "Banking & Govt", college: "Joined State Bank of India", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80", quote: "Daily DI speed drills and mock interviews made the difference." },
  { name: "Siddhesh Pawar", exam: "SSC CGL 2024", score: "AIR 219", year: "2024", category: "Banking & Govt", college: "Selected as Inspector (Central Excise)", img: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=300&q=80", quote: "TCS-pattern PYQ sheets and Advance Maths clinics were spot on." },
  { name: "Tanvi Joshi", exam: "MHT-CET 2024 (PCB)", score: "99.89 Percentile", year: "2024", category: "Engineering & Medical", college: "Admitted to ICT Mumbai (B.Pharm)", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80", quote: "Structured revision schedules kept me calm through board & CET exams." },
  { name: "Kunal Bhosale", exam: "IBPS PO 2024", score: "Final Merit List", year: "2024", category: "Banking & Govt", college: "Joined Bank of Baroda", img: "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=300&q=80", quote: "Clear strategy for sectional cutoffs helped me clear in my very first attempt." }
];

const YEARWISE_RESULTS = [
  { year: "2026", mhtcet: "142 Students > 99%ile", jee: "68 IIT / NIT Selections", neet: "84 Govt MBBS Seats", civil: "29 UPSC / MPSC Selections", bankingSsc: "165+ Bank & SSC Offers" },
  { year: "2025", mhtcet: "126 Students > 99%ile", jee: "59 IIT / NIT Selections", neet: "76 Govt MBBS Seats", civil: "24 UPSC / MPSC Selections", bankingSsc: "148+ Bank & SSC Offers" },
  { year: "2024", mhtcet: "110 Students > 99%ile", jee: "51 IIT / NIT Selections", neet: "69 Govt MBBS Seats", civil: "19 UPSC / MPSC Selections", bankingSsc: "132+ Bank & SSC Offers" }
];

const TESTIMONIALS_DATA = [
  {
    name: "Aarav Deshpande",
    role: "MHT-CET 99.94%ile | COEP Pune",
    category: "Engineering & Medical",
    img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
    quote: "Joining Crea Coaching Hub was the turning point of my Class 12 preparation. Instead of rushing the syllabus, teachers ensured every concept was crystal clear and backed by weekly CBT tests. My mock scores jumped from 115 to 176 in four months."
  },
  {
    name: "Priyanka Jadhav",
    role: "UPSC CSE AIR 148 (Demo Sample)",
    category: "Civil Services",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    quote: "Most institutes leave you overwhelmed with bulky notes. At Crea, the mentors helped me streamline my booklist and evaluated my Mains answers within 48 hours with actionable feedback. That discipline carried me all the way to the final list."
  },
  {
    name: "Mrs. Madhuri Kulkarni",
    role: "Parent of NEET 2026 Topper",
    category: "Engineering & Medical",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    quote: "What impressed us most as parents was the transparent monthly progress report and personal care. Whenever my daughter felt stressed before mock exams, her faculty mentor sat with her to rework her revision plan."
  },
  {
    name: "Neha Verma",
    role: "SBI PO Selected Candidate",
    category: "Banking & Govt",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    quote: "Coming from an Arts background, Quantitative Aptitude used to intimidate me. Prof. Amitabh's step-by-step shortcuts and daily puzzle practice helped me clear SBI PO Prelims, Mains, and Interview in my very first attempt."
  },
  {
    name: "Omkar Shinde",
    role: "MPSC Rajyaseva State Rank 11",
    category: "Civil Services",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    quote: "The bilingual lectures and updated descriptive answer-writing workshops gave me clarity on the new MPSC pattern. The on-campus reading room environment kept me focused for 10 hours every day."
  },
  {
    name: "Siddhesh Pawar",
    role: "SSC CGL AIR 219",
    category: "Banking & Govt",
    img: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=200&q=80",
    quote: "From Geometry theorems to Tier-II Computer Knowledge, every single topic was covered with TCS-pattern previous year questions. No fluff, just focused exam-oriented preparation."
  }
];

const RESOURCES_DATA = [
  { title: "Crea Coaching Hub Official Brochure 2026–27", category: "Brochure", exam: "All Exams", format: "PDF (Sample)", desc: "Complete overview of courses, academic methodology, batch schedules, and counselling contacts.", link: "assets/Crea-Coaching-Hub-Brochure-2026.pdf" },
  { title: "MHT-CET Physics & Maths Formula Compendium", category: "Formula Sheets", exam: "MHT-CET", format: "Study Guide", desc: "High-yield chapter-wise formulas for Rotational Dynamics, Electrostatics, Calculus, and Vectors.", link: "assets/Crea-Coaching-Hub-Brochure-2026.pdf" },
  { title: "JEE Main High-Weightage Chapters Analysis (2022–2026)", category: "Previous Year Papers", exam: "JEE", format: "Analysis Pack", desc: "Data-backed breakdown of the top 30 scoring chapters across Physics, Chemistry, and Maths.", link: "assets/Crea-Coaching-Hub-Brochure-2026.pdf" },
  { title: "NEET Biology NCERT Diagram & Assertion-Reason Bank", category: "Syllabus PDFs", exam: "NEET", format: "Revision Pack", desc: "250+ curated NCERT statement-based practice questions covering Human Physiology and Genetics.", link: "assets/Crea-Coaching-Hub-Brochure-2026.pdf" },
  { title: "UPSC Prelims & Mains Complete Syllabus Tracker", category: "Syllabus PDFs", exam: "UPSC", format: "Checklist", desc: "Micro-topic breakdown of GS Papers I–IV, CSAT, and recommended standard reference booklist.", link: "assets/Crea-Coaching-Hub-Brochure-2026.pdf" },
  { title: "MPSC Monthly Maharashtra Current Affairs Digest", category: "Current Affairs", exam: "MPSC", format: "Bilingual Digest", desc: "Curated state schemes, Maharashtra economic survey highlights, and 100 practice MCQs.", link: "assets/Crea-Coaching-Hub-Brochure-2026.pdf" },
  { title: "Banking Quant & Puzzle 100-Question Speed Drill", category: "Previous Year Papers", exam: "Banking", format: "Practice Set", desc: "Timed seating arrangement, floor puzzle, and Data Interpretation sets for SBI & IBPS PO.", link: "assets/Crea-Coaching-Hub-Brochure-2026.pdf" },
  { title: "SSC CGL Tier-I & Tier-II Static GK Capsule", category: "Current Affairs", exam: "SSC", format: "Revision Notes", desc: "One-liner notes on Indian Polity, Classical Arts, Awards, and Science based on recent TCS shifts.", link: "assets/Crea-Coaching-Hub-Brochure-2026.pdf" }
];

const NEWS_DATA = [
  {
    id: "news-1",
    title: "Admissions Open for Winter & 2027 Foundation Batches (MHT-CET, JEE, NEET)",
    category: "Batch Announcements",
    date: "01 Dec 2026",
    readTime: "3 min read",
    img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    excerpt: "New classroom and hybrid batches commence from mid-December 2026 with early-bird scholarship test opportunities.",
    content: "Crea Coaching Hub has officially opened enquiries for the December 2026 and January 2027 Foundation, Target, and Crash batches across MHT-CET, JEE Main & Advanced, and NEET (UG). Students can book a complimentary demo lecture and take the Crea National Admission & Scholarship Test (CNAST) to evaluate their current readiness and qualify for merit scholarships up to 75%. Batch sizes remain capped at 45 students to maintain individual mentoring quality."
  },
  {
    id: "news-2",
    title: "How to Balance Class 12 HSC Boards with MHT-CET 2027 Effectively",
    category: "Preparation Strategy",
    date: "26 Nov 2026",
    readTime: "5 min read",
    img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    excerpt: "A practical 90-day study blueprint by Dr. Arvind Kulkarni to score 90%+ in Boards and 99+ percentile in MHT-CET.",
    content: "Because 80% of MHT-CET questions are drawn directly from the Class 12 Maharashtra State Board syllabus, preparing for Boards and CET does not mean doubling your workload. Focus on mastering textbook derivations and solved examples first—this secures your HSC score. Immediately follow each chapter with 60 timed MCQ drills and a 20-minute formula recall sheet. By January, dedicate every Sunday to a full 3-hour CBT mock test so your speed and accuracy peak together."
  },
  {
    id: "news-3",
    title: "UPSC CSE 2027: Structuring High-Scoring Mains Answers from Month One",
    category: "Preparation Strategy",
    date: "19 Nov 2026",
    readTime: "4 min read",
    img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
    excerpt: "Why waiting until after Prelims to start answer writing is the biggest mistake aspirants make.",
    content: "Top rankers consistently emphasize that Prelims and Mains are two sides of the same conceptual coin. Start by writing just two 150-word answers daily after reading your newspaper editorial. Follow a crisp Intro–Body–Way Forward structure, underline constitutional articles or committee reports, and draw simple schematic flowcharts wherever relevant. Consistent 15-minute daily writing builds effortless speed under examination pressure."
  },
  {
    id: "news-4",
    title: "IBPS & SBI Recruitment Calendar 2027: Key Milestones & Preparation Timeline",
    category: "Exam Alerts",
    date: "12 Nov 2026",
    readTime: "3 min read",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    excerpt: "Plan your 6-month Quant, Reasoning, and Banking Awareness schedule ahead of upcoming PO and Clerk notifications.",
    content: "Banking recruitment cycles move rapidly from notification to Prelims and Mains within 90 days. Aspirants targeting SBI PO, IBPS PO, RRB, and Clerk exams in 2027 should complete foundational arithmetic and seating-arrangement fundamentals at least four months prior to Prelims. Dedicate the final two months strictly to sectional speed tests, Mains-level Data Interpretation, and current financial awareness."
  },
  {
    id: "news-5",
    title: "Crea Scholarship Test (CNAST) Scheduled for 13 December 2026",
    category: "Batch Announcements",
    date: "05 Nov 2026",
    readTime: "2 min read",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    excerpt: "Meritorious students from Class 10, 11, 12 and Graduation can earn up to 75% tuition fee waivers.",
    content: "The Crea National Admission & Scholarship Test (CNAST) will be conducted in both offline campus mode and proctored online mode on Sunday, 13 December 2026. The 60-minute aptitude and syllabus-readiness test evaluates logical reasoning and core subject fundamentals. Registration is completely free via our Admissions page or campus counselling desk."
  },
  {
    id: "news-6",
    title: "NEET (UG) Biology: Why NCERT Statement-Based Questions Decide Top Ranks",
    category: "Exam Alerts",
    date: "28 Oct 2026",
    readTime: "4 min read",
    img: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80",
    excerpt: "Dr. Siddharth Joshi breaks down recent NTA question trends and how to avoid negative marking traps.",
    content: "In recent NEET (UG) papers, nearly 40% of Biology questions have shifted to Statement I/II, Match the Column, and Assertion-Reason formats. Every word in NCERT—including figure captions, summary boxes, and scientist introductions—matters. Our recommendation is active recall: convert every paragraph into 3–4 true/false checks and maintain an error notebook for every mock test."
  }
];

const GENERAL_FAQS = [
  { category: "Admissions", q: "How do I take admission at Crea Coaching Hub?", a: "Start by submitting an Admission Enquiry or booking a Free Demo Class online. Our academic counsellor will schedule a 1-on-1 diagnostic interaction, share the detailed fee structure and scholarship options, and assist you with batch onboarding." },
  { category: "Admissions", q: "Can I attend a free demo class before enrolling?", a: "Yes! Every prospective student is eligible for up to 2 complimentary demo lectures (offline or live online) so you can experience our faculty teaching style and classroom environment firsthand." },
  { category: "Courses & Batches", q: "What is the typical batch size at Crea Coaching Hub?", a: "We intentionally cap our classroom batches at 40–45 students for JEE/NEET/MHT-CET and 50 students for Civil Services & Banking so every student receives direct faculty interaction." },
  { category: "Courses & Batches", q: "Do you offer both offline classroom and online live batches?", a: "Yes. All 7 flagship programs are available in Offline Classroom mode and Hybrid/Live Online mode. Classroom students also receive recorded backup lectures for missed classes or revision." },
  { category: "Faculty & Material", q: "Is printed study material and test series included in the course?", a: "Yes. Comprehensive printed modules, daily practice sheets (DPPs), previous year question banks, and full-length mock test series (CBT/OMR/Mains) are included in the respective program." },
  { category: "Faculty & Material", q: "How are student doubts resolved outside class hours?", a: "We conduct dedicated daily doubt-clearing counters on campus, weekly 1-on-1 faculty clinics, and moderated digital doubt-resolution groups." },
  { category: "Fees & Scholarships", q: "Are scholarships or installment plans available?", a: "Yes. Students can earn up to 75% tuition scholarship through our CNAST Scholarship Test or past board/exam merit. Easy monthly/quarterly fee installment options are also available at the campus desk." },
  { category: "Fees & Scholarships", q: "Does the website accept online fee payments?", a: "No. This website handles admission enquiries, counselling requests, and free demo bookings only. Official fee payment and enrollment confirmation are completed strictly after academic counselling." }
];
