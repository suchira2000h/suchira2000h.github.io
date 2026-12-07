// ============ EDIT ONLY THIS FILE to update your website ============
// Add/remove items by copying a { ... }, block. Keep commas and quotes.
const SITE = {
  name: "Suchira Hathurusinghe",
  title: "Research Assistant, Wayamba University of Sri Lanka",
  headline: "Engineering across energy, thermal systems and embedded hardware.",
  intro: "I'm a research assistant at Wayamba University of Sri Lanka and an Engineering Technology graduate (BEngTech Hons, Electrotechnology, CGPA 3.86/4.00). I work across disciplines, from experiments and data analysis to electronics, firmware and prototyping, and I enjoy applying them to practical energy problems.",
  email: "suchira2000h@gmail.com",
  cv: "Suchira_Hathurusinghe_CV.pdf",
  links: [
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=etVGDnUAAAAJ&hl=en" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/YOUR-PROFILE" }   // <-- replace
  ],
  photo: "images/profile.jpg",   // optional portrait; leave file out to hide
  seeking: "My latest work estimates the thermal diffusivity of coconut shell with sensor-based experiments and inverse heat conduction analysis. Before this I worked on hybrid battery, capacitor and flywheel storage, battery state-of-charge estimation, biomass pyrolysis and a pedal-assist e-bike system. What connects them is building, measuring and modelling real systems.",   // <-- edit
  interests: [
    "Energy systems and storage",
    "Thermal and biomass engineering",
    "Experimental methods and data analysis",
    "Embedded systems and instrumentation",
    "Prototyping and applied engineering"
  ]
};

const PUBLICATIONS = [
  { year: "In press", text: "Hathurusinghe, H.K.G.S.H., & Bandara, M.R.H.E. Comparative Evaluation of Polynomial and Analytical Models for Empirical State-of-Charge (SOC) Estimation in Lithium-Ion Batteries for Resource-Constrained Environments.", venue: "Journal of Emerging Science, Engineering and Technology (JESET)", kind: "Journal, full paper, accepted" },
  { year: "2026", text: "Hathurusinghe, H.K.G.S.H., Wickramasinghe, I.P.M., Jayathunga, B.J.C.L., & Fernando, W.A.M. Effect of Particle Size on the Thermal Diffusivity of Coconut Shell: An Inverse Radial Conduction Approach.", venue: "11th Wayamba University Research Congress (WURC 2026), 13 November 2026", kind: "Conference abstract" },
  { year: "2026", text: "Hathurusinghe, H.K.G.S.H., & Bandara, M.R.H.E. Life Extension of Lithium-Ion Batteries through Hybrid Integration with Capacitors and Dynamic Power Sharing using a Flywheel Energy Storage System.", venue: "4th Wayamba University Engineering Technology Symposium (WUETeCS-2026)", kind: "Conference, full paper" },
  { year: "2025", text: "Hathurusinghe, H.K.G.S.H., Pathirathna, H.P.M.C.L., Bandara, W.G.R.T., Priyadarshana, G.I.T., Wickramasinghe, I.P.M., Jayathunga, B.J.C.L., & Bandara, M.R.H.E. Development of a Frictionless Flywheel Energy Storage System for Domestic Applications in Sri Lanka.", venue: "ICSD-2025, Colombo, 9–10 May 2025, Book of Abstracts p. 89", kind: "Conference abstract", url: "" }
];

const PATENTS = [
  { date: "Nov 2025", title: "Method of auto throttle control based on pedal force for electric bicycles", number: "Application No. LK/P/1/23828 · submitted, pending (not yet granted)", role: "Co-inventor, Wayamba University of Sri Lanka", text: "Detects pedal force in real time and adjusts motor assistance to give proportional support. Developed as Ride Sync." },
  { date: "Mar 2024", title: "Method for pyrolysis control using interconnected multiple reactors and synthesis gas bleeding", number: "Application No. LK/P/1/23048 · submitted, pending (not yet granted)", role: "Co-inventor, Wayamba University of Sri Lanka", text: "A controlled pyrolysis method using interconnected reactors to improve the management and use of biomass-derived gases." }
];

// images: list of files inside the images/ folder. Missing files show a "photo coming" box.
const PROJECTS = [
  { title: "Thermal diffusivity of coconut shell",
    meta: "Current research · funded by OGFICE · manuscript in preparation for an indexed journal",
    text: "Sensor-based radial heat conduction experiments on coconut shell across particle-size fractions, with thermal diffusivity estimated by inverse analysis. Experiments and data collection are complete, and an extended full-length manuscript is close to submission. An abstract is published at WURC 2026.",
    tags: ["Heat transfer", "Inverse methods", "Biomass", "Data analysis"],
    images: ["images/thermal-1.jpg", "images/thermal-2.jpg", "images/thermal-3.jpg"] },
  { title: "Life extension of Li-ion batteries with capacitors and a flywheel",
    meta: "Undergraduate thesis, 2025–2026",
    text: "A hybrid storage system that shares power dynamically between a lithium-ion battery, capacitors and a flywheel, so the battery sees fewer damaging current peaks.",
    tags: ["Energy storage", "Power electronics"],
    images: ["images/thesis-1.jpg", "images/thesis-2.jpg"] },
  { title: "Frictionless flywheel energy storage for homes",
    meta: "Team project, presented at ICSD-2025",
    text: "A domestic-scale flywheel storage system designed for Sri Lankan households. Presented at the 2nd International Conference on University-Industry Collaborations for Sustainable Development.",
    tags: ["Flywheel", "Clean energy"],
    images: ["images/flywheel-1.jpg", "images/flywheel-2.jpg"] },
  { title: "Ride Sync: pedal-force e-bike assist",
    meta: "Oct 2024 – Jul 2026 · patent pending LK/P/1/23828 · technology transferred to industry",
    text: "A wireless sensor reads rider effort and adjusts motor assistance in real time, with brake safety cut-off. I designed the multilayer control PCB and worked on the battery. One of the first technology transfers from the Faculty of Technology, Wayamba University.",
    tags: ["Embedded", "PCB design", "E-mobility"],
    images: ["images/ridesync-1.jpg", "images/ridesync-2.jpg"] },
  { title: "Waya Cottage Energizer",
    meta: "Jun 2023 – Aug 2025 · patent pending LK/P/1/23048",
    text: "Recovers waste heat and energy-rich gases from biochar production in coconut cottage industries to run a food dehydrator. Supports SDGs 7, 8, 12 and 13.",
    tags: ["Biomass", "Pyrolysis", "Thermal"],
    images: ["images/energizer-1.jpg", "images/energizer-2.jpg"] },
  { title: "Li-ion state-of-charge estimation models",
    meta: "Accepted journal paper (JESET)",
    text: "Compared polynomial and analytical empirical models for estimating SOC on low-cost, resource-limited hardware.",
    tags: ["Batteries", "Modelling"],
    images: ["images/soc-1.jpg"] }
];

// logo: optional file in images/logos/ (square PNG works best). Missing files are simply hidden.
const EXPERIENCE = [
  { role: "Research Assistant", org: "Wayamba University of Sri Lanka (OGFICE funded)", logo: "images/logos/wayamba.png", dates: "Jul 2026 – present", text: "Sensor-based experiments and thermal data analysis; preparing a journal manuscript." },
  { role: "Trainee Embedded Engineer", org: "Gavesha Labs (Pvt) Ltd.", logo: "images/logos/gavesha.png", dates: "Aug 2025 – Feb 2026", text: "Built RC vehicles, wrote ESP32 firmware in MicroPython, designed analog circuits, and mentored students at Gavesh Tech Club." },
  { role: "BEngTech (Hons) Electrotechnology", org: "Wayamba University of Sri Lanka, IESL-accredited (Sydney Accord)", logo: "images/logos/wayamba.png", dates: "Feb 2022 – Jul 2026", text: "CGPA 3.86/4.00. Final two semesters 4.00 SGPA." },
  { role: "Trainee Assistant Manager", org: "Mathurata Plantations Ltd.", logo: "images/logos/mathurata.png", dates: "Apr – Oct 2021", text: "Supervised daily operations of the Halgranoya division." }
];

const SKILLS = {
  "CAD and 3D": "Onshape, Blender",
  "Electronics": "EasyEDA, Proteus, multilayer PCB design",
  "FPGA": "Quartus",
  "Microcontrollers": "Arduino, ESP32/ESP8266, Raspberry Pi, Altera",
  "Fabrication": "3D printing, laser cutting"
};

const LEADERSHIP = [
  "President, Waya Robotics Club (2024–2025)",
  "Vice President, Invention Club (2023–2024)",
  "University Coordinator, G17 UAC Global Fellowship: led 17 University Ambassadors (2024–2025)"
];

const REFEREES = [
  { name: "Dr. Manjula Wickramasinghe", role: "Dean, Faculty of Technology, Wayamba University of Sri Lanka", email: "manjulaw@wyb.ac.lk" },
  { name: "Mr. Hasitha Bandara", role: "Senior Lecturer, Dept. of Electrotechnology, Wayamba University of Sri Lanka", email: "hasithae@wyb.ac.lk" }
];
