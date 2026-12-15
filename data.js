/* =====================================================================
   iCoRe Lab website — ALL CONTENT LIVES IN THIS FILE.
   Edit the values below and the whole site updates. No build step.
   ===================================================================== */

const LAB = {
  shortName: "iCoRe Lab",
  name: "Intelligent Collaborative Robotics & Digital Twin Lab",
  nameKo: "지능형 협동로봇·디지털 트윈 연구실",
  department: "Department of Mechanical, Robotics and Energy Engineering",
  university: "Dongguk University",
  address: "30, Pildong-ro 1-gil, Jung-gu, Seoul 04620, Republic of Korea",
  addressKo: "(04620) 서울특별시 중구 필동로 1길 30, 동국대학교",
  office: "", // e.g. "Wonheung Hall, Room 000" — leave "" to hide
  email: "sohail@dgu.ac.kr",
  tagline:
    "We build digital twins and collaborative robots that people can trust — physically grounded models, explainable AI and robots that work safely alongside humans in factories and operating rooms.",
  welcome:
    "Welcome to the Intelligent Collaborative Robotics & Digital Twin (iCoRe) Lab at Dongguk University. We combine robot kinematics and dynamics, mathematical modelling and trustworthy machine learning to create virtual replicas of physical systems and to put them to work. Our current focus is on digital twins of robots and engineering systems, and on collaborative robots (cobots) that share space and tasks with people — from human–robot collaboration in manufacturing to robot-assisted surgical navigation. This builds on our track record in prognostics and health management, fault diagnosis of industrial robots, imageless navigated knee arthroplasty validated in cadaveric studies, parallel-manipulator modelling and explainable AI for thermal imaging.",
  welcomeKo:
    "동국대학교 iCoRe 연구실은 로봇 기구학·동역학, 수학적 모델링, 신뢰 가능한 인공지능을 융합하여 물리 시스템의 디지털 트윈을 구축하고 활용합니다. 로봇 및 공학 시스템의 디지털 트윈과 사람과 함께 작업하는 협동로봇을 중점 연구하며, 제조 현장의 인간–로봇 협업부터 로봇 보조 수술 내비게이션까지 다룹니다. 이는 고장 예지 및 건전성 관리(PHM), 산업용 로봇 고장 진단, 무영상 내비게이션 무릎 인공관절 수술, 병렬 매니퓰레이터 모델링, 설명 가능한 열화상 인공지능 연구 경험을 기반으로 합니다.",
};

const PI = {
  name: "Muhammad Sohail",
  degree: "Ph.D., Mechanical Engineering",
  title: "Assistant Professor",
  role: "Principal Investigator, iCoRe Lab",
  photo: "muhammad-sohail.jpg", // add your photo with this file name
  links: {
    scholar: "https://scholar.google.com/citations?user=x-c_mFsAAAAJ&hl=en",
    orcid: "https://orcid.org/0000-0002-6902-9384",
    linkedin: "https://www.linkedin.com/in/skilkhan/",
  },
  bio:
    "Prof. Muhammad Sohail is an Assistant Professor in the Department of Mechanical, Robotics and Energy Engineering at Dongguk University, where he leads the iCoRe Lab. He received his Ph.D. from Dongguk University in 2024 with a thesis on AI-enhanced osteoarthritis diagnosis for computer-assisted knee arthroplasty, followed by postdoctoral research in the same department. Trained in mechatronics, design and manufacturing, and vibration, control and automation, his work spans the analytical modelling of parallel manipulators, imageless navigated knee arthroplasty — including six Korean patent filings — prognostics and health management, fault diagnosis of industrial robots, and explainable AI for infrared thermography. His lab now focuses on digital twins and collaborative robots. He has published 17 journal articles, most in SCIE Q1 journals, and 24 conference papers.",
  interests: [
    "Digital twins of robots & engineering systems",
    "Collaborative robots & human–robot interaction",
    "Robot kinematics, dynamics & parallel manipulators",
    "Prognostics, health management & robot fault diagnosis",
    "Robot-assisted surgical navigation (TKA & UKA)",
    "Explainable / trustworthy AI",
    "Infrared thermography & digital biomarkers",
  ],
  education: [
    { degree: "Ph.D., Vibration, Control & Automation", school: "Department of Mechanical, Robotics and Energy Engineering, Dongguk University, Seoul, Korea", year: "2020 – 2024",
      note: "Thesis: Artificial intelligence-enhanced osteoarthritis diagnosis for computer-assisted knee arthroplasty · Advisor: Prof. Heung Soo Kim" },
    { degree: "M.S., Mechanical Engineering (Design & Manufacturing)", school: "College of E&ME, National University of Sciences and Technology (NUST), Islamabad, Pakistan", year: "2013 – 2016",
      note: "Dissertation: Application of Lagrangian formulation to predict the positioning error of parallel manipulator under external loads · Advisor: Prof. Sajid Ullah Butt" },
    { degree: "B.Sc., Mechatronics Engineering", school: "University of Engineering and Technology (UET) Taxila, Chakwal Campus, Pakistan", year: "2008 – 2012",
      note: "Dissertation: pH control of chemical plant using Peripheral Interface Microcontroller · Advisor: Prof. Khuram Saleem" },
  ],
  experience: [
    { position: "Assistant Professor", place: "Department of Mechanical, Robotics and Energy Engineering, Dongguk University, Seoul, Korea", year: "2026 – Present" },
    { position: "Postdoctoral Researcher", place: "Department of Mechanical, Robotics and Energy Engineering, Dongguk University, Seoul, Korea", year: "2024 – 2026" },
    { position: "Part-time Lecturer", place: "National University of Sciences and Technology (NUST), MCE Campus, Risalpur, Pakistan", year: "2017 – 2019" },
  ],
  memberships: [
    { text: "Korea Society of Prognostics and Health Management (KSPHM)", year: "2022 –" },
    { text: "Korean Society of Mechanical Engineers (KSME)", year: "2022 –" },
    { text: "Korea Multi-Scale Mechanics Society (KMSM)", year: "2021 –" },
    { text: "Computational Structural Engineering Institute of Korea (COSEIK)", year: "2021 –" },
    { text: "Pakistan Engineering Council (PEC)", year: "2012 –" },
  ],
  awards: [
    { text: "Best Poster Award — “Regression-based age estimation using region-specific thermal biomarkers”, Korea Multi-Scale Mechanics Society", year: "2025.08",
      link: "https://drive.google.com/file/d/1UzJcqDXTJMTbmxHjHvJo4pfogAq_C9m-/view" },
    { text: "Best Paper Award — “Algorithm for infrared-based imageless navigation in unicondylar knee arthroplasty: a cadaveric study”, 31st International Congress on Sound and Vibration (ICSV31)", year: "2025.07",
      link: "https://drive.google.com/file/d/1IjoFpKUVIazTm56LV-BdeP18alivrVqw/view" },
    { text: "Best Thesis and Research Graduate Student Award, President of Dongguk University", year: "2024.08" },
    { text: "Outstanding Paper Award — “Modified Whiteside’s Line-Based Transepicondylar Axis for Imageless Total Knee Arthroplasty”, BK21 AIMS Center, Dongguk University", year: "2023.01",
      link: "https://drive.google.com/file/d/1tR-8Gdw5inzjrGo3xQAAw4RpKoFqsaLJ/view" },
    { text: "SRD Scholarship for Ph.D. studies, Dongguk University", year: "2020 – 2023" },
  ],
};

/* People — grouped by degree. status: "current" | "alumni"
   group: "postdoc" | "phd" | "ms" | "undergrad" */
const PEOPLE = [
  { name: "Mohad Tanveer", group: "phd", status: "current", photo: "mohad-tanveer.jpg",
    topic: "Trustworthy machine learning for lithium-ion battery state-of-health estimation; digital twins for engine structural integrity", email: "" },
  { name: "Muhammad Umar Elahi", group: "phd", status: "current", photo: "muhammad-umar-elahi.jpg",
    topic: "", email: "" },
  { name: "Muhammad Muzammil Azad", group: "phd", status: "alumni", photo: "muhammad-muzammil-azad.jpg",
    topic: "Structural health monitoring, non-destructive testing and digital twins; deep learning for knee osteoarthritis", now: "" },
  { name: "Jun Young Kim", group: "ms", status: "alumni", photo: "jun-young-kim.jpg",
    topic: "Machine-learning and surrogate-model stress estimation after total knee arthroplasty", now: "" },
];

const RESEARCH = [
  {
    id: "twin",
    title: "Digital Twins for Robots & Engineering Systems",
    icon: "twin",
    current: true,
    summary:
      "Virtual replicas that stay synchronised with their physical counterparts. We combine analytical kinematics and dynamics, finite element and surrogate models with sensor data and machine learning to build digital twins of robots, machines and structures — for monitoring, prediction, what-if simulation and life-cycle management.",
    keywords: ["Digital twin", "Physics-informed ML", "Surrogate models", "Simulation", "Life-cycle management"],
  },
  {
    id: "cobot",
    title: "Collaborative Robots & Human–Robot Interaction",
    icon: "cobot",
    current: true,
    summary:
      "Collaborative robots (cobots) that work safely and efficiently alongside people. We study modelling and control of cobot manipulators, human–robot collaboration in manufacturing and medical settings, and digital-twin-driven planning and safety monitoring.",
    keywords: ["Cobots", "Human–robot collaboration", "Robot control", "Safety", "Manipulators"],
  },
  {
    id: "phm",
    title: "Prognostics, Health Management & Robot Fault Diagnosis",
    icon: "pulse",
    summary:
      "Reliable monitoring of engineering systems: unsupervised fault diagnosis of industrial robots, damage detection and NDT of fibre-reinforced composites, trustworthy state-of-health estimation for lithium-ion batteries, digital twins for engine structural integrity, and sensor health in driver-assistance systems.",
    keywords: ["Fault diagnosis", "Industrial robots", "SHM", "Battery SOH", "NDT"],
  },
  {
    id: "surgery",
    title: "Robot-Assisted & Imageless Surgical Navigation",
    icon: "knee",
    summary:
      "Navigation for total and unicondylar knee arthroplasty without pre-operative CT: anatomical coordinate systems, registration with minimal points, cutting-plane and alignment computation, infrared tracking and cadaveric validation — protected by six Korean patent filings.",
    keywords: ["TKA", "UKA", "Surgical navigation", "Registration", "Cadaveric study"],
  },
  {
    id: "robotics",
    title: "Robot Kinematics, Dynamics & Parallel Manipulators",
    icon: "robot",
    summary:
      "Analytical models of parallel manipulators such as the Stewart platform: Lagrangian formulations that predict 6-DOF positioning error and mode shapes under external loads.",
    keywords: ["Parallel manipulators", "Stewart platform", "Lagrangian dynamics"],
  },
  {
    id: "thermo",
    title: "Thermal Imaging & Explainable Medical AI",
    icon: "thermo",
    summary:
      "Full-body infrared thermography and digital biomarkers with explainable ensemble learning for biological age prediction, plus deep transfer learning for knee osteoarthritis grading and surrogate models of post-operative contact stress.",
    keywords: ["Infrared thermography", "Digital biomarkers", "XAI", "Knee OA", "Transfer learning"],
  },
];

/* Publications.
   type:   "journal" | "conference" | "patent"
   status: optional, e.g. "Under review", "Registered", "Accepted"
   metrics: optional badge text (journals)
   tags:   research ids from RESEARCH above
   Names listed in LAB_MEMBERS are highlighted automatically. */
const LAB_MEMBERS = ["Muhammad Sohail", "Mohad Tanveer", "Muhammad Umar Elahi", "Muhammad Muzammil Azad", "Jun Young Kim"];

const dbpia = (n) => `https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE${n}`;

const PUBLICATIONS = [
  /* ---------------- Journals ---------------- */
  { id: "J18", type: "journal", year: 2026, status: "Under review", authors: "Muhammad Sohail, Heung Soo Kim",
    title: "Flexion-Driven Algorithm for Imageless Navigation in Unicondylar Knee Arthroplasty",
    venue: "Ain Shams Engineering Journal", tags: ["surgery"] },
  { id: "J17", type: "journal", year: 2026, authors: "Muhammad Sohail, Hikmat Yar, Jeong Hwan Park, Sanghun Lee, Ho Jun Kim, Heung Soo Kim",
    title: "Explainable Ensemble Learning for Human Age Prediction from a Novel Clinical Full-Body Thermal Imaging Dataset",
    venue: "Journal of Clinical Medicine", detail: "15(22), 8785", doi: "10.3390/jcm15228785", metrics: "SCIE · Q1", tags: ["thermo"] },
  { id: "J16", type: "journal", year: 2026, authors: "Muhammad Sohail, Hikmat Yar, Heung Soo Kim",
    title: "A Review of Explainable Machine Learning in Medical Thermography for Interpretable Thermal Feature Analysis and Biomarker Discovery",
    venue: "Mathematics", detail: "14(10), 1666", doi: "10.3390/math14101666", metrics: "SCIE · Q1 · IF 2.2", tags: ["thermo"] },
  { id: "J15", type: "journal", year: 2026, authors: "Muhammad Sohail, Mohad Tanveer, Heung Soo Kim",
    title: "Trustworthy Machine Learning and Mathematical Modelling for Lithium-Ion Battery State-of-Health Estimation",
    venue: "Mathematics", detail: "14(11), 1879", doi: "10.3390/math14111879", metrics: "SCIE · Q1 · IF 2.2", tags: ["phm"] },
  { id: "J14", type: "journal", year: 2026, authors: "Muhammad Muzammil Azad, Izaz Raouf, Muhammad Sohail, Mohad Tanveer, Heung Soo Kim",
    title: "Evolution of Computational Approaches for Engine Structural Integrity in Life Cycle Management: From Traditional Methods to Digital Twin Technology",
    venue: "Journal of Computational Design and Engineering", doi: "10.1093/jcde/qwag023", metrics: "SCIE · Q1 · IF 6.1", tags: ["twin", "phm"] },
  { id: "J13", type: "journal", year: 2026, authors: "Muhammad Sohail, Salman Khalid, Muhammad Umar Elahi, Heung Soo Kim",
    title: "CAD-Based Analysis and Experimental Validation of Registration Errors in Imageless Total Knee Arthroplasty",
    venue: "Journal of Clinical Medicine", detail: "15(6), 2335", doi: "10.3390/jcm15062335", metrics: "SCIE · Q1 · IF 2.9", tags: ["surgery"] },
  { id: "J12", type: "journal", year: 2025, authors: "Izaz Raouf, Muhammad Sohail, Heung Soo Kim, Jae-Hyun Chung",
    title: "A Brief Review of Traumatic Brain Injury Based on Finite Element Modeling",
    venue: "Multiscale Science and Engineering", doi: "10.1007/s42493-025-00131-3", tags: ["thermo"] },
  { id: "J11", type: "journal", year: 2025, authors: "Muhammad Sohail, Muhammad Muzammil Azad, Heung Soo Kim",
    title: "Knee Osteoarthritis Severity Detection Using Deep Inception Transfer Learning",
    venue: "Computers in Biology and Medicine", detail: "186, 109641", doi: "10.1016/j.compbiomed.2024.109641", metrics: "SCIE · Q1 · IF 7.0 · Top 2.3%", tags: ["thermo"] },
  { id: "J10", type: "journal", year: 2024, authors: "Muhammad Muzammil Azad, Izaz Raouf, Muhammad Sohail, Heung Soo Kim",
    title: "Structural Health Monitoring of Laminated Composites Using Lightweight Transfer Learning",
    venue: "Machines", detail: "12, 589", doi: "10.3390/machines12090589", metrics: "SCIE · Q2 · IF 2.1", tags: ["phm"] },
  { id: "J09", type: "journal", year: 2024, authors: "Muhammad Sohail, Heung Soo Kim",
    title: "Bridging Theory and Practice: A Comprehensive Algorithm for Imageless Total Knee Arthroplasty",
    venue: "Computers in Biology and Medicine", detail: "177, 108662", doi: "10.1016/j.compbiomed.2024.108662", metrics: "SCIE · Q1 · IF 7.7", tags: ["surgery"] },
  { id: "J08", type: "journal", year: 2024, authors: "Muhammad Sohail, Jaehyun Park, Jaehun Lee, Heung Soo Kim",
    title: "Limitations in Transitioning from Conventional to Modern Total Knee Arthroplasty: A Review",
    venue: "Multiscale Science and Engineering", doi: "10.1007/s42493-024-00095-w", tags: ["surgery"] },
  { id: "J07", type: "journal", year: 2024, authors: "Muhammad Muzammil Azad, Jaehyun Jung, Muhammad Umar Elahi, Muhammad Sohail, Prashant Kumar, Heung Soo Kim",
    title: "Failure Modes and Non-Destructive Testing Techniques for Fiber-Reinforced Polymer Composites",
    venue: "Journal of Materials Research and Technology", detail: "33, 9519–9537", doi: "10.1016/j.jmrt.2024.11.269", metrics: "SCIE · Q1 · IF 6.6", tags: ["phm"] },
  { id: "J06", type: "journal", year: 2023, authors: "Jun Young Kim, Muhammad Sohail, Heung Soo Kim",
    title: "Rapid Estimation of Contact Stresses in Imageless Total Knee Arthroplasty",
    venue: "Mathematics", detail: "11(16), 3527", doi: "10.3390/math11163527", metrics: "SCIE · Q1 · IF 2.4", tags: ["thermo", "surgery"] },
  { id: "J05", type: "journal", year: 2023, authors: "Muhammad Sohail, Jun Young Kim, Jaehyun Park, Heung Soo Kim, Jaehun Lee",
    title: "Femoral Coordinate System Based on Articular Surfaces: Implications for Computer-Assisted Knee Arthroplasty",
    venue: "Computers in Biology and Medicine", detail: "163, 107229", doi: "10.1016/j.compbiomed.2023.107229", metrics: "SCIE · Q1 · IF 6.7", tags: ["surgery"] },
  { id: "J04", type: "journal", year: 2023, authors: "Asif Khan, Muhammad Muzammil Azad, Muhammad Sohail, Heung Soo Kim",
    title: "A Review of Physics-Based Models in Prognostics and Health Management of Laminated Composite Structures",
    venue: "International Journal of Precision Engineering and Manufacturing-Green Technology", detail: "10(6), 1615–1635", doi: "10.1007/s40684-023-00509-4", metrics: "SCIE · Q1 · IF 4.66", tags: ["phm"] },
  { id: "J03", type: "journal", year: 2022, authors: "Muhammad Sohail, Jaehyun Park, Jun Young Kim, Heung Soo Kim, Jaehun Lee",
    title: "Modified Whiteside's Line-Based Transepicondylar Axis for Imageless Total Knee Arthroplasty",
    venue: "Mathematics", detail: "10(19), 3670", doi: "10.3390/math10193670", metrics: "SCIE · Q1 · IF 2.59", tags: ["surgery"] },
  { id: "J02", type: "journal", year: 2022, authors: "Izaz Raouf, Asif Khan, Salman Khalid, Muhammad Sohail, Muhammad Muzammil Azad, Heung Soo Kim",
    title: "Sensor-Based Prognostic Health Management of Advanced Driver Assistance System for Autonomous Vehicles: A Recent Survey",
    venue: "Mathematics", detail: "10, 3233", doi: "10.3390/math10183233", metrics: "SCIE · Q1 · IF 2.59", tags: ["phm"] },
  { id: "J01", type: "journal", year: 2018, authors: "Muhammad Sohail, Sajid Ullah Butt, A. A. Baqai",
    title: "An Analytical Approach for Positioning Error and Mode Shape Analysis of n-Legged Parallel Manipulator",
    venue: "International Journal of Computer Integrated Manufacturing", detail: "31(8), 677–691", doi: "10.1080/0951192X.2017.1379098", metrics: "SCIE · Q2", tags: ["robotics"] },

  /* ---------------- Conferences ---------------- */
  { id: "C24", type: "conference", year: 2026, authors: "Muhammad Sohail, Heung Soo Kim",
    title: "Unsupervised Fault Diagnosis of Industrial Robots Using Density-Based Clustering",
    venue: "KSME Annual Meeting 2026, Jeju, Korea", tags: ["phm", "robotics"] },
  { id: "C23", type: "conference", year: 2026, authors: "Muhammad Sohail, Hikmat Yar, Heung Soo Kim",
    title: "Interpreting Human Age Estimation from Full-Body Infrared Thermography with Explainable AI",
    venue: "KSME Conference 2026, Yeosu, Korea", tags: ["thermo"] },
  { id: "C22", type: "conference", year: 2025, authors: "Muhammad Sohail, Ho Jun Kim, Heung Soo Kim",
    title: "Region-Specific Infrared Thermal Biomarkers for Age Prediction",
    venue: "KSNVE 2025, Jeongseon, Korea", url: dbpia(12558425), tags: ["thermo"] },
  { id: "C21", type: "conference", year: 2025, authors: "Muhammad Sohail, Ho Jun Kim, Heung Soo Kim",
    title: "Multi-method Feature Selection and Machine Learning for Age Prediction from Infrared Thermal Body Images",
    venue: "KSNVE 2025, Gyeongju, Korea", url: "https://conf.ksnve.or.kr/2025f/pages/outline.vm", tags: ["thermo"] },
  { id: "C20", type: "conference", year: 2025, award: "Best Poster Award", authors: "Muhammad Sohail, Ho Jun Kim, Heung Soo Kim",
    title: "Regression-Based Age Estimation Using Region-Specific Thermal Biomarkers",
    venue: "KMSM Symposium 2025, Daejeon, Korea", url: "https://kmsm.or.kr/Conference/ConferenceView.asp?AC=0&CODE=CC20250701", tags: ["thermo"] },
  { id: "C19", type: "conference", year: 2025, award: "Best Paper Award", authors: "Muhammad Sohail, Heung Soo Kim",
    title: "Algorithm for Infrared-Based Imageless Navigation in Unicondylar Knee Arthroplasty: A Cadaveric Study",
    venue: "31st International Congress on Sound and Vibration (ICSV31), Incheon, Korea", url: "https://icsv31.org/index.php?va=viewpage&vaid=175&vasort=title", tags: ["surgery"] },
  { id: "C18", type: "conference", year: 2025, authors: "Muhammad Sohail, Muhammad Muzammil Azad, Heung Soo Kim",
    title: "AI-Driven Knee Osteoarthritis Severity Detection Using Deep Transfer Learning",
    venue: "KSME Conference 2025, Jeju, Korea", url: dbpia(12157431), tags: ["thermo"] },
  { id: "C17", type: "conference", year: 2024, authors: "Muhammad Sohail, Heung Soo Kim",
    title: "Utilizing Minimal Registration Points in Imageless Navigated Unicondylar Knee Arthroplasty",
    venue: "COSEIK 2024 Regular Academic Conference, Jeju, Korea", url: "https://www.coseik.or.kr/boards/notice/34485/detail/news/notice/", tags: ["surgery"] },
  { id: "C16", type: "conference", year: 2023, authors: "Muhammad Sohail, Jun Young Kim, Heung Soo Kim",
    title: "HKA and Flexion Angles Measurement for Imageless Total Knee Arthroplasty",
    venue: "KSME Annual Meeting 2023 (International Session), Incheon, Korea", url: dbpia(11708499), tags: ["surgery"] },
  { id: "C15", type: "conference", year: 2023, authors: "Muhammad Sohail, Jun Young Kim, Heung Soo Kim",
    title: "Cutting Plane Calculation During Imageless Total Knee Arthroplasty",
    venue: "Busan, Korea", url: dbpia(11525473), tags: ["surgery"] },
  { id: "C14", type: "conference", year: 2022, authors: "Muhammad Sohail, Jun Young Kim, Heung Soo Kim",
    title: "The Femoral Coordinate System Using Curve Fitting Method",
    venue: "Korea Multi-Scale Mechanics Symposium 2022, Seoul, Korea", url: "https://kmsm.or.kr/Conference/ConferenceView.asp?AC=0&CODE=CC20221001", tags: ["surgery"] },
  { id: "C13", type: "conference", year: 2022, authors: "Jun Young Kim, Muhammad Sohail, Heung Soo Kim",
    title: "Surrogate Model-Based Stress Estimation After Total Knee Arthroplasty",
    venue: "Korea Multi-Scale Mechanics Symposium 2022 (KMSM 2022), Seoul, Korea", url: "https://kmsm.or.kr/Conference/ConferenceView.asp?AC=0&CODE=CC20221001", tags: ["thermo"] },
  { id: "C12", type: "conference", year: 2022, authors: "Jun Young Kim, Muhammad Sohail, Heung Soo Kim",
    title: "Estimation of Tibia Stress According to Alignment After Total Knee Arthroplasty",
    venue: "2022 COSEIK Academy Symposium, Sokcho, Korea", tags: ["thermo"] },
  { id: "C11", type: "conference", year: 2022, authors: "Muhammad Sohail, Jun Young Kim, Heung Soo Kim",
    title: "Three-Step Femoral Coordinate System for an Imageless Total Knee Arthroplasty",
    venue: "KSME Annual Meeting 2022, Jeju, Korea", url: dbpia(11182463), tags: ["surgery"] },
  { id: "C10", type: "conference", year: 2022, authors: "Jun Young Kim, Muhammad Sohail, Heung Soo Kim",
    title: "Machine Learning Based Stress Estimation After Total Knee Arthroplasty",
    venue: "KSME Annual Meeting 2022, Jeju, Korea", url: dbpia(11182936), tags: ["thermo"] },
  { id: "C09", type: "conference", year: 2022, authors: "Muhammad Sohail, Jun Young Kim, Heung Soo Kim",
    title: "Comparison of Multiple Transverse Axes for Assigning Femoral Coordinate System During Imageless Total Knee Arthroplasty",
    venue: "Regular Conference of the Korean PHM Society, Seoul, Korea", url: "http://www.phm.or.kr/event/schedule_view.php?code=phmk22", tags: ["surgery"] },
  { id: "C08", type: "conference", year: 2022, authors: "Jun Young Kim, Muhammad Sohail, Heung Soo Kim",
    title: "Estimation of Stress After Total Knee Arthroplasty Using Multiple Linear Regression",
    venue: "Regular Conference of the Korean PHM Society, Seoul, Korea", url: "http://www.phm.or.kr/event/schedule_view.php?code=phmk22", tags: ["thermo"] },
  { id: "C07", type: "conference", year: 2022, authors: "Muhammad Sohail, Jun Young Kim, Heung Soo Kim",
    title: "Choice of Transepicondylar Axis by Projection Method During Imageless Total Knee Arthroplasty",
    venue: "2022 Spring Conference in CAE and Applied Mechanics, KSME, Busan, Korea", url: dbpia(11071259), tags: ["surgery"] },
  { id: "C06", type: "conference", year: 2022, authors: "Jun Young Kim, Muhammad Sohail, Heung Soo Kim",
    title: "A Study on Estimating the Lower Extremity Coordinate System Using Double Projection During Total Knee Arthroplasty",
    venue: "2022 Spring Conference in CAE and Applied Mechanics, KSME, Busan, Korea", url: dbpia(11071316), tags: ["surgery"] },
  { id: "C05", type: "conference", year: 2022, authors: "Jun Young Kim, Muhammad Sohail, Heung Soo Kim",
    title: "Study on Estimation of Femur Coordinate System by Double Projection During Total Knee Arthroplasty",
    venue: "COSEIK Annual Conference 2022, Jeju, Korea", url: "https://www.coseik.or.kr/boards/notice/27355/detail/news/notice/", tags: ["surgery"] },
  { id: "C04", type: "conference", year: 2021, authors: "Muhammad Sohail, Asif Khan, Jun Young Kim, Heung Soo Kim",
    title: "Feasible Transverse Axes for Femoral Coordinate System During Total Knee Arthroplasty",
    venue: "7th Korea Multi-Scale Mechanics Symposium (KMSM 2021), Gumi, Korea", url: "http://kmsm.or.kr/Conference/ConferenceView.asp?AC=0&CODE=CC20210701&B_CATE=BBC1", tags: ["surgery"] },
  { id: "C03", type: "conference", year: 2021, authors: "Muhammad Sohail, Asif Khan, Heung Soo Kim",
    title: "Choices of Femoral and Tibial Coordinate Systems and Their Impact on Total Knee Arthroplasty",
    venue: "KSME Annual Meeting 2021, Gwangju, Korea", url: dbpia(10896576), tags: ["surgery"] },
  { id: "C02", type: "conference", year: 2021, authors: "Muhammad Sohail, Asif Khan, Heung Soo Kim",
    title: "Establishing Coordinate System for Total Knee Arthroplasty Using Imageless Technique",
    venue: "Asia Pacific Conference of the Prognostics and Health Management Society 2021, Korea", url: "http://www.phm.or.kr/unkown.php?ptype=view&code=newsletter&idx=5517", tags: ["surgery"] },
  { id: "C01", type: "conference", year: 2016, authors: "Muhammad Sohail, Sajid Ullah Butt, A. A. Baqai",
    title: "Positioning Error Analysis of Parallel Manipulator Using Lagrangian Formulation",
    venue: "26th International Conference on Flexible Automation and Intelligent Manufacturing (FAIM 2016), Seoul, Korea", url: "https://www.researchgate.net/publication/305703310_Positioning_error_analysis_of_Parallel_Manipulator_using_Lagrangian_Formalization", tags: ["robotics"] },

  /* ---------------- Patents (Korea) ---------------- */
  { id: "P06", type: "patent", year: 2023, status: "Under review", authors: "Heung Soo Kim, Jaehun Lee, Muhammad Sohail, Jaehyun Park, Jun Young Kim",
    title: "Device and Method for Planning Knee Arthroplasty", venue: "KR Patent Application 10-2023-0063504", tags: ["surgery"] },
  { id: "P05", type: "patent", year: 2022, status: "Under review", authors: "Heung Soo Kim, Jaehun Lee, Jun Young Kim, Jaehyun Park, Y. G. Park, Muhammad Sohail",
    title: "Surgical Instrument, Navigation Surgery Device and Method for Operating Navigation Surgery Device", venue: "KR Patent Application 10-2022-0067588", tags: ["surgery"] },
  { id: "P04", type: "patent", year: 2023, status: "Accepted", authors: "Heung Soo Kim, Jaehun Lee, Muhammad Sohail, Jaehyun Park, Jun Young Kim",
    title: "Device and Method for Setting Coordinate System of Total Knee Arthroplasty", venue: "KR Patent Application 10-2023-0019338", tags: ["surgery"] },
  { id: "P03", type: "patent", year: 2022, status: "Accepted", authors: "Heung Soo Kim, Jaehun Lee, Y. G. Park, Jaehyun Park, Jun Young Kim, Muhammad Sohail",
    title: "Probe Capable of Controlling the Motor When the Drill Approaches an Area Out of the Cutting Volume", venue: "KR Patent Application 10-2022-0067415", tags: ["surgery"] },
  { id: "P02", type: "patent", year: 2022, status: "Registered", authors: "Heung Soo Kim, Jaehun Lee, Jaehyun Park, Muhammad Sohail, Jun Young Kim, Y. G. Park",
    title: "Real Measurement Transferred to Virtual Environment for Feasibility Assessment of TKA", venue: "KR Patent No. 10-2811778",
    url: "https://drive.google.com/file/d/1g4ROOk7PGSjrGzyzFCvZwbbG1d0C00-J/view", tags: ["surgery"] },
  { id: "P01", type: "patent", year: 2022, status: "Registered", authors: "Heung Soo Kim, Jaehun Lee, Jaehyun Park, Y. G. Park, Jun Young Kim, Muhammad Sohail",
    title: "Determination and Prediction of Abnormal Status of Markers for Total Knee Arthroplasty Using AI", venue: "KR Patent No. 10-2796408",
    url: "https://drive.google.com/file/d/1fRIyB_INCGdUOpDbsJiIq_vcbmjO62LB/view", tags: ["surgery"] },
];

/* News / Notice — newest first. date: "YYYY.MM" or "YYYY" */
const NEWS = [
  { date: "2026.11", tag: "Talk", text: "Presented unsupervised fault diagnosis of industrial robots using density-based clustering at the KSME Annual Meeting 2026, Jeju." },
  { date: "2026", tag: "Lab", text: "Prof. Muhammad Sohail appointed Assistant Professor; the iCoRe Lab launches with a focus on digital twins and collaborative robots." },
  { date: "2026", tag: "Paper", text: "Explainable ensemble learning for human age prediction from a new clinical full-body thermal imaging dataset published in <em>Journal of Clinical Medicine</em>." },
  { date: "2026.05", tag: "Talk", text: "Presented explainable-AI interpretation of age estimation from full-body infrared thermography at KSME 2026, Yeosu." },
  { date: "2026.05", tag: "Paper", text: "Ph.D. student Mohad Tanveer's work on trustworthy ML for lithium-ion battery state-of-health estimation published in <em>Mathematics</em>." },
  { date: "2026.05", tag: "Paper", text: "Review of explainable machine learning in medical thermography published in <em>Mathematics</em>." },
  { date: "2026.03", tag: "Paper", text: "Review on digital twins for engine structural integrity published in <em>Journal of Computational Design and Engineering</em> (IF 6.1)." },
  { date: "2026", tag: "Paper", text: "CAD-based analysis and experimental validation of registration errors in imageless TKA published in <em>Journal of Clinical Medicine</em>." },
  { date: "2025.08", tag: "Award", text: "Best Poster Award at the KMSM Symposium 2025 for region-specific thermal biomarkers for age estimation." },
  { date: "2025.07", tag: "Award", text: "Best Paper Award at ICSV31 for an infrared-based imageless navigation algorithm for unicondylar knee arthroplasty, validated in a cadaveric study." },
  { date: "2025", tag: "Paper", text: "Knee osteoarthritis severity detection with deep Inception transfer learning published in <em>Computers in Biology and Medicine</em> (IF 7.0, top 2.3%)." },
  { date: "2024.08", tag: "Award", text: "Best Thesis and Research Graduate Student Award from the President of Dongguk University." },
];

/* Recruiting banner on the home & contact pages. Set open:false to hide. */
const RECRUITING = {
  open: true,
  text: "We are looking for motivated M.S., Ph.D. and integrated M.S.–Ph.D. students, postdocs and undergraduate interns interested in digital twins, collaborative robots, robot modelling and control, and trustworthy AI for robotics and medicine. Send your CV and a short statement of interest to",
};
