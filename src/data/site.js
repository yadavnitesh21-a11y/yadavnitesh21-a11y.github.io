/**
 * All site content lives here so it can be edited without touching components.
 * Copy rule: plain wording, no em or en dashes in visible text (use "to" for ranges).
 * Privacy rule: never add home address, phone, date of birth, family details,
 * religion or marital status.
 */

export const person = {
  name: 'Prof. Niteshkumar Yadav',
  shortName: 'N. Yadav',
  email: 'yadavnitesh21@gmail.com',
  tagline: 'Teaching physics, studying materials, writing books and making videos.',
  intro:
    'I teach Engineering Physics at the School of Computing, MIT Art, Design and Technology University, Pune. My research looks at functional materials, from spinel oxides to high-entropy alloys, and I am a Ph.D. scholar in Physics. Outside the lab and the classroom I write books and run two YouTube channels.',
  roles: ['Physics Educator', 'Materials Researcher', 'Author', 'Creator'],
}

export const links = {
  linkedin: 'https://www.linkedin.com/in/niteshkumar-yadav-a918731a1',
  scholar: 'https://scholar.google.com/citations?user=jTnYUtwAAAAJ',
  orcid: 'https://orcid.org/0009-0003-4794-0163',
  physicsPath: 'https://www.youtube.com/@PhysicsPathEdu',
  struggleToons: 'https://www.youtube.com/@StruggleToonsOfficial',
  reddit: 'https://www.reddit.com/user/StruggleToons',
  cv: '/cv.pdf', // public CV without personal details
}

export const socials = [
  { key: 'linkedin', label: 'LinkedIn', href: links.linkedin },
  { key: 'scholar', label: 'Google Scholar', href: links.scholar },
  { key: 'orcid', label: 'ORCID', href: links.orcid },
  { key: 'youtube', label: 'PhysicsPath on YouTube', href: links.physicsPath },
  { key: 'youtube', label: 'Struggle Toons on YouTube', href: links.struggleToons },
  { key: 'reddit', label: 'Reddit', href: links.reddit },
]

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/research', label: 'Research' },
  { to: '/books', label: 'Books' },
  { to: '/recognition', label: 'Recognition' },
  { to: '/learning', label: 'Learning' },
  { to: '/creator', label: 'Creator' },
  { to: '/contact', label: 'Contact' },
]

export const counters = [
  { value: 11, suffix: '+', label: 'Years teaching', caption: 'Teaching physics since July 2015' },
  { value: 4, suffix: '', label: 'Publications', caption: '2 journal papers and 2 book chapters' },
  { value: 3, suffix: '', label: 'Books', caption: 'Published in 2026' },
  { value: 13, suffix: '+', label: 'Certifications and FDPs', caption: 'NPTEL courses, FDPs, conferences and seminars' },
]

export const teasers = [
  { to: '/about', title: 'About', text: 'Teaching philosophy, languages, hobbies and skills.', cta: 'Read about me' },
  { to: '/experience', title: 'Experience', text: '11+ years of teaching at MIT ADT University and MANET.', cta: 'See experience' },
  { to: '/research', title: 'Research', text: 'Journal papers, book chapters and conference work.', cta: 'View research' },
  { to: '/books', title: 'Books', text: 'A mystery novel, a practical guide to AI for teachers and a research publishing guide.', cta: 'See the books' },
  { to: '/recognition', title: 'Recognition', text: 'Copyrights, a design application, memberships and roles.', cta: 'View recognition' },
  { to: '/learning', title: 'Learning', text: 'NPTEL courses, FDPs, conferences and seminars.', cta: 'See courses and FDPs' },
  { to: '/creator', title: 'Creator', text: 'PhysicsPath and Struggle Toons on YouTube.', cta: 'Watch the channels' },
  { to: '/contact', title: 'Contact', text: 'Write to me about teaching, research or collaboration.', cta: 'Get in touch' },
]

export const about = {
  objective:
    'Dedicated and enthusiastic Assistant Professor with a passion for Physics. I aim to use my teaching experience to create a dynamic and inspiring learning environment, fostering academic growth and critical thinking.',
  philosophy:
    'As an educator, I believe in nurturing a learning environment that encourages active participation and intellectual curiosity. By giving students a strong foundation in Engineering Physics, I aim to inspire lifelong learning and equip them with the skills they need to succeed in their academic and professional lives.',
  languages: ['English', 'Hindi', 'Marathi'],
  hobbies: ['Reading Physics books', 'Sports', 'Community service'],
  teachingSkills: [
    'Communication and presentation',
    'Physics subject expertise',
    'Technology-enhanced teaching',
    'Critical thinking and problem solving',
    'Collaborative learning environments',
  ],
  researchSkills: [
    'XRD and Rietveld refinement (FullProf)',
    'Materials synthesis (sol-gel)',
    'Machine learning for materials',
    'Scientific writing',
  ],
}

export const experience = [
  {
    role: 'Assistant Professor',
    org: 'School of Computing, MIT Art, Design and Technology University, Pune',
    period: 'Jan 2023 to present',
    points: ['Engineering Physics lectures and practicals', 'Innovative teaching methods'],
  },
  {
    role: 'Assistant Professor',
    org: 'Maharashtra Academy of Naval Education and Training (MANET), Pune',
    period: 'Jul 2015 to Dec 2022',
    points: [
      'Nautical Physics and Electronics I and II',
      'Curriculum development and academic planning',
      'Research collaboration and publications',
    ],
  },
]

export const education = [
  { title: 'Ph.D. Scholar (Physics)', org: 'MIT-ADT University', period: 'Joined Aug 2025' },
  { title: 'Product Management with Generative and Agentic AI', org: 'BITSoM', period: 'Dec 2025 to Jul 2026, completed' },
  { title: 'SET', org: 'State Eligibility Test', period: 'July 2019' },
  { title: 'M.Sc. Physics', org: 'Nowrosjee Wadia College, Pune', period: '2013, 69.4%' },
  { title: 'B.Sc. Physics', org: 'Annasaheb Magar College, Hadapsar, Pune', period: '2011, 76.94%' },
]

// type: journal | chapter | conference
export const research = [
  {
    type: 'journal',
    title: 'Sol-gel auto-combustion synthesis and properties evaluation of Mo-doped nickel ferrite nanoparticles for high-performance supercapacitor electrodes',
    venue: 'Journal of Energy Storage (Elsevier)',
    meta: 'Vol. 179, 2026, Art. 123845',
    note: 'Co-author',
    link: { label: 'DOI', href: 'https://doi.org/10.1016/j.est.2026.123845' },
  },
  {
    type: 'journal',
    title: 'Study of Attenuation Coefficient of Wet and Dry Wood of Jambool (Syzygium cumini) at Different Gamma Ray Energies',
    venue: 'Journal of Chemical, Biological and Physical Sciences',
  },
  {
    type: 'chapter',
    title: 'Accelerated Discovery of Corrosion Resistant High-Entropy Alloys via Machine Learning and Combinatorial Sputtering',
    venue: 'Frontiers in Chemical Sciences (FICS-2026), Lulu ebook',
    meta: '15 May 2026, ISBN 9781105520389',
  },
  {
    type: 'chapter',
    title: 'Inversion-Degree Engineering in Spinel Oxide Nanomaterials: Cation Site Occupancy as a Quantitative Design Descriptor for Chemical Sensing',
    venue: 'IIP Series, "Shaping the Future with Smart Materials and Emerging Technologies"',
    note: 'Accepted',
  },
  {
    type: 'conference',
    title: 'Accelerated Discovery of Corrosion Resistant High-Entropy Alloys via Machine Learning and Combinatorial Sputtering',
    venue: 'FICS-2026, Anandibai Raorane Arts, Commerce and Science College, Vaibhavwadi',
    meta: '17 to 18 Feb 2026',
  },
  {
    type: 'conference',
    title: 'Observation-Age Commissioning of Coastal Telemetry-Loss Fallbacks: A Multi-Station Retrospective Evaluation',
    venue: '17th ZEUGMA International Congress on Scientific Research and Innovation, Gaziantep, Türkiye',
    meta: '1 to 3 Dec 2026, online presentation on 2 Dec 2026',
    note: 'With Dr. Sachin Potdar',
  },
]

export const books = [
  {
    title: 'From Data to DOI',
    subtitle: 'How to write, submit and publish research papers, with AI prompts for every stage',
    format: 'Ebook (PDF)',
    date: 'Dec 2026',
    authors: 'With Nilesh Chaudhari',
    coverAuthors: 'Yadav, Chaudhari',
    href: 'https://topmate.io/niteshkumaryadav/2446812',
    store: 'Topmate',
    theme: 'ai',
  },
  {
    title: 'The Last Experiment',
    subtitle: 'A Professor Arjun Mishra Mystery, Book 1',
    format: 'Kindle',
    date: '27 Oct 2026',
    authors: 'Niteshkumar Yadav',
    coverAuthors: 'Niteshkumar Yadav',
    href: 'https://www.amazon.in/dp/B0HPD1SB66',
    theme: 'mystery',
  },
  {
    title: 'AI Drafts, the Teacher Decides',
    format: 'Kindle',
    date: '10 Nov 2026',
    authors: 'With Sachin Potdar, Nilesh Chaudhari and Sopan Rathod',
    coverAuthors: 'Yadav, Potdar, Chaudhari, Rathod',
    href: 'https://www.amazon.in/dp/B0HR67W18P',
    theme: 'ai',
  },
]

// status: registered | filed | review | active
export const recognition = [
  {
    kind: 'Copyright',
    title: 'Copyright registered (Literary Work)',
    detail: 'Copyright Office India, Reg. No. LD-20260201394, Nov 2026. With Nilesh Chaudhari and Sachin Potdar.',
    status: 'Registered',
    tone: 'gold',
  },
  {
    kind: 'Copyright',
    title: 'Copyright filed (Literary Work): "AI Drafts, the Teacher Decides"',
    detail: 'Diary No. LD-52224/2026-CO.',
    status: 'Under examination',
    tone: 'purple',
  },
  {
    kind: 'Industrial design',
    title: 'Industrial design application: "High-Speed Superconducting Processor Module"',
    detail: 'Indian Design Office, No. 527966-001, filed 30 Nov 2026. One of eight applicants.',
    status: 'Under process',
    tone: 'purple',
  },
  {
    kind: 'Membership',
    title: 'Member, American Association to Advance Powder Diffraction (AAAPD)',
    detail: '2026.',
    status: 'Member',
    tone: 'ivory',
  },
  {
    kind: 'Membership',
    title: 'Life Member, ISTE',
    detail: 'LM 145687.',
    status: 'Life member',
    tone: 'ivory',
  },
  {
    kind: 'Role',
    title: 'Coordinator, two-week ISTE-sanctioned FDP (SF-STTP)',
    detail:
      '"A Transformative Paradigm for Interdisciplinary Applications", MIT ADT University, 11 to 23 Dec 2026. Sanctioned by ISTE on 7 Dec 2026.',
    status: 'Coordinator',
    tone: 'gold',
  },
  {
    kind: 'Role',
    title: 'Peer reviewer, IOP Publishing journals',
    detail:
      '2 manuscripts reviewed: Measurement Science and Technology (Nov 2026) and Engineering Research Express (Dec 2026). Verified on Web of Science, ResearcherID RNC-5232-2026.',
    link: 'https://www.webofscience.com/wos/author/record/RNC-5232-2026',
    status: 'Reviewer',
    tone: 'gold',
  },
]

// category: nptel | fdp | conf  (conf = Conference and Seminar)
export const learning = [
  {
    year: '2026',
    items: [
      { cat: 'nptel', title: 'Physics of Renewable Energy Systems', by: 'NPTEL, IIT Kharagpur', when: '12 weeks, Jul to Oct 2026' },
      { cat: 'fdp', title: 'Rietveld Refinement of XRD using FullProf', by: 'CACR', when: '2 to 8 Oct 2026' },
      { cat: 'fdp', title: 'UGC-MMTTP FDP "ICT and AI for Quality Teaching and Research"', by: 'UGC-MMTTC JNVU Jodhpur with GNIOT', when: '17 to 23 Sep 2026, Grade A+' },
      { cat: 'fdp', title: 'Advancements in Engineering Materials for Sustainability', by: 'Sree Sakthi Engineering College, Coimbatore', when: '18 to 20 Jun 2026' },
      { cat: 'fdp', title: 'Generative AI for Academia', by: "JSPM's Rajarshi Shahu College of Engineering, Pune", when: '20 to 25 Apr 2026' },
      { cat: 'nptel', title: 'An Introduction to Lasers and Laser Systems', by: 'NPTEL-AICTE FDP', when: '12 weeks, Jan to Apr 2026' },
      { cat: 'fdp', title: 'Honours Course in Cyber Security under NEP 2020 and Industry 5.0', by: 'ISTE-approved national FDP, ICEM Pune with SPPU', when: '2026' },
    ],
  },
  {
    year: '2024',
    items: [
      { cat: 'conf', title: 'INDIA@2047: Role of Higher Education in Making India a Developed Nation', by: 'National conference', when: '4 Mar 2024' },
      { cat: 'conf', title: 'Careers in Science and Technology 2024', by: 'S and T Digital conference', when: '3 to 4 Feb 2024' },
      { cat: 'fdp', title: 'From Idea to Impact: Advancing Faculty Research and Innovation', by: 'FDP', when: '15 to 19 Jan 2024' },
    ],
  },
  {
    year: '2023',
    items: [
      { cat: 'fdp', title: 'Modern Trends of Design Thinking, Sciences and Professional Skills in Engineering', by: 'ASH Dept, MIT-ADT', when: '11 to 22 Dec 2023' },
    ],
  },
  {
    year: 'Earlier',
    items: [
      { cat: 'conf', title: 'Madhava Mathematics Competition', by: 'TIFR Mumbai', when: 'Jan 2010' },
      { cat: 'conf', title: 'Material Characterization Techniques and Medical Electronics', by: 'Seminar, A.M. College', when: 'Feb 2011' },
      { cat: 'conf', title: 'Nanomaterial: Preparation, Characterization and Application', by: 'Seminar, A.M. College', when: 'Jan 2012' },
      { cat: 'conf', title: 'Career Guidance and Counselling for Postgraduates', by: 'Workshop, H. V. Desai College, Pune', when: 'Sep 2012' },
    ],
  },
]

export const channels = [
  {
    name: 'PhysicsPath',
    handle: '@PhysicsPathEdu',
    blurb: 'Short Engineering Physics explainers.',
    since: 'Since Oct 2026',
    href: links.physicsPath,
    subscribe: 'https://www.youtube.com/@PhysicsPathEdu?sub_confirmation=1',
    variant: 'physics',
  },
  {
    name: 'Struggle Toons',
    handle: '@StruggleToonsOfficial',
    blurb: 'Short 2D animated comedy about everyday adult life.',
    since: 'Since Nov 2026',
    href: links.struggleToons,
    subscribe: 'https://www.youtube.com/@StruggleToonsOfficial?sub_confirmation=1',
    variant: 'toons',
  },
]
