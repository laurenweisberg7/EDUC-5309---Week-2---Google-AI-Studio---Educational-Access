import img1964TitleVi from '../assets/images/milestone_1964_title_vi_1798484798274.jpg';
import img1973Hallway from '../assets/images/milestone_1973_hallway_1798487883567.jpg';
import img1974LauEeoa from '../assets/images/milestone_1974_lau_eeoa_1798484800930.jpg';
import img1975Idea from '../assets/images/milestone_1975_idea_1798484802770.jpg';
import img1990AdaFlat from '../assets/images/milestone_1990_ada_flat_1798485766483.jpg';
import img1990TxGt from '../assets/images/milestone_1990_tx_gt_1798484802092.jpg';
import img2026TxElps from '../assets/images/milestone_2026_tx_elps_1798485936044.jpg';

export type Jurisdiction = 'federal' | 'texas';

export interface AuthoritativeSource {
  title: string;
  agency: string;
  url: string;
  description: string;
}

export interface KeyTermDefinition {
  id: string;
  term: string;
  shortLabel?: string;
  plainDefinition: string;
  whyTeachersCare: string;
  introducedInId: string;
  introducedYear: string;
  scope: Jurisdiction;
}

export interface ClassroomExample {
  setting: string;
  situation: string;
  howLawHelps: string;
  teacherTakeaway: string;
}

export interface Milestone {
  id: string;
  stepNumber: number;
  year: string;
  railLabel: string;
  shortTitle: string;
  fullTitle: string;
  jurisdiction: Jurisdiction;
  jurisdictionLabel: string;
  authority: string;
  legalCitation: string;
  imageUrl?: string;
  imageClassName?: string;
  imageAlt?: string;
  figureCaption: string;
  oneLineHook: string;
  plainSummary: string[];
  beforeAndAfter: {
    before: string;
    after: string;
  };
  whyItMatters: string[];
  historicalDistinction?: {
    heading: string;
    intro: string;
    items: {
      year: string;
      label: string;
      detail: string;
    }[];
  };
  classroom: ClassroomExample;
  keyTermIds: string[];
  reflectionPrompt: string;
  sources: AuthoritativeSource[];
  isInteractiveGraphic?: boolean;
}

export const KEY_TERMS: KeyTermDefinition[] = [
  {
    id: 'title-vi',
    term: 'Title VI (Civil Rights Act of 1964)',
    shortLabel: 'Title VI',
    plainDefinition:
      'A federal rule saying schools that take federal money cannot discriminate against students based on race, color, or national origin.',
    whyTeachersCare:
      'It requires fair access to classes, clubs, counseling, discipline, and language support—and protects students from harassment tied to their background.',
    introducedInId: 'civil-rights-1964',
    introducedYear: '1964',
    scope: 'federal',
  },
  {
    id: 'ocr',
    term: 'Office for Civil Rights (OCR)',
    shortLabel: 'OCR',
    plainDefinition:
      'The branch of the U.S. Department of Education that investigates civil rights complaints in schools and helps districts follow federal law.',
    whyTeachersCare:
      'OCR publishes practical parent and educator guides explaining what schools must provide under Title VI, Section 504, and Title II.',
    introducedInId: 'civil-rights-1964',
    introducedYear: '1964',
    scope: 'federal',
  },
  {
    id: 'section-504',
    term: 'Section 504 of the Rehabilitation Act',
    shortLabel: 'Section 504',
    plainDefinition:
      'A federal civil rights law that protects people with disabilities from being left out or treated unfairly in any school or program that receives federal funds.',
    whyTeachersCare:
      'It covers a wide range of health, physical, sensory, and learning needs—even when a student does not need specialized special education classes.',
    introducedInId: 'section-504-1973',
    introducedYear: '1973',
    scope: 'federal',
  },
  {
    id: '504-plan',
    term: '504 Plan',
    shortLabel: '504 Plan',
    plainDefinition:
      'A written plan outlining the specific classroom accommodations or supports a student with a disability needs to have equal access to school.',
    whyTeachersCare:
      'As a teacher, you legally follow a student’s 504 Plan—such as preferential seating, extended test time, or scheduled nurse check-ins.',
    introducedInId: 'section-504-1973',
    introducedYear: '1973',
    scope: 'federal',
  },
  {
    id: 'fape',
    term: 'Free Appropriate Public Education (FAPE)',
    shortLabel: 'FAPE',
    plainDefinition:
      'The promise that eligible students with disabilities receive an education tailored to their needs at no cost to their families.',
    whyTeachersCare:
      'FAPE appears in both Section 504 and IDEA. It means equal access is a right, not a favor—and schools cannot ask families to pay for required supports.',
    introducedInId: 'section-504-1973',
    introducedYear: '1973',
    scope: 'federal',
  },
  {
    id: 'eeoa',
    term: 'Equal Educational Opportunities Act (EEOA)',
    shortLabel: 'EEOA',
    plainDefinition:
      'A 1974 federal law requiring states and public school districts to take “appropriate action” to overcome language barriers so all students can participate in class.',
    whyTeachersCare:
      'It reinforces the Supreme Court’s Lau v. Nichols ruling and applies to public school agencies nationwide, even beyond specific federal grant programs.',
    introducedInId: 'lau-eeoa-1974',
    introducedYear: '1974',
    scope: 'federal',
  },
  {
    id: 'idea',
    term: 'Individuals with Disabilities Education Act (IDEA)',
    shortLabel: 'IDEA',
    plainDefinition:
      'The main federal special education law. First passed in 1975 as the Education for All Handicapped Children Act (P.L. 94-142), it was renamed IDEA in 1990.',
    whyTeachersCare:
      'It guarantees specialized instruction, related services, parent partnership, and strong legal protections for eligible students from birth through age 21.',
    introducedInId: 'idea-1975',
    introducedYear: '1975',
    scope: 'federal',
  },
  {
    id: 'iep',
    term: 'Individualized Education Program (IEP)',
    shortLabel: 'IEP',
    plainDefinition:
      'A customized legal roadmap written by a team—including parents, teachers, and specialists—detailing a student’s goals, specialized instruction, and services under IDEA.',
    whyTeachersCare:
      'General education teachers are vital members of the IEP team. You help set realistic goals and put accommodations and modifications into daily practice.',
    introducedInId: 'idea-1975',
    introducedYear: '1975',
    scope: 'federal',
  },
  {
    id: 'lre',
    term: 'Least Restrictive Environment (LRE)',
    shortLabel: 'LRE',
    plainDefinition:
      'The rule that students with disabilities should learn alongside peers without disabilities as much as appropriate, with the right supports brought to them.',
    whyTeachersCare:
      'Inclusion starts in the general education classroom. Moving a student to a separate setting happens only when aids and services are not enough.',
    introducedInId: 'idea-1975',
    introducedYear: '1975',
    scope: 'federal',
  },
  {
    id: 'ada',
    term: 'Americans with Disabilities Act (ADA)',
    shortLabel: 'ADA',
    plainDefinition:
      'A broad 1990 civil rights law guaranteeing equal access to public life—including public schools (Title II), private schools (Title III), workplaces, and digital tools.',
    whyTeachersCare:
      'It extends accessibility beyond federal funding and covers physical spaces, communication (like captions or interpreters), field trips, and school websites.',
    introducedInId: 'ada-1990',
    introducedYear: '1990',
    scope: 'federal',
  },
  {
    id: 'gt-texas',
    term: 'Gifted and Talented (G/T) Education',
    shortLabel: 'G/T',
    plainDefinition:
      'Texas law defines a G/T student as someone performing at or showing potential for remarkably high levels of accomplishment compared with peers of the same age, experience, or environment.',
    whyTeachersCare:
      'Equal access also means students who already master grade-level work deserve meaningful challenge—not just extra worksheets or waiting on others.',
    introducedInId: 'texas-gt-1990',
    introducedYear: '1990',
    scope: 'texas',
  },
  {
    id: 'texas-state-plan-gt',
    term: 'Texas State Plan for the Education of G/T Students',
    shortLabel: 'State Plan',
    plainDefinition:
      'The accountability framework first adopted by the Texas State Board of Education (SBOE) in 1990 to set statewide standards for identifying and serving G/T learners.',
    whyTeachersCare:
      'It guides local district policies on fair identification, curriculum depth, family communication, and teacher training (such as foundational G/T hours).',
    introducedInId: 'texas-gt-1990',
    introducedYear: '1990',
    scope: 'texas',
  },
  {
    id: 'elps',
    term: 'English Language Proficiency Standards (ELPS)',
    shortLabel: 'ELPS',
    plainDefinition:
      'Texas’s required classroom standards for helping students who are learning English build listening, speaking, reading, and writing skills inside every subject.',
    whyTeachersCare:
      'ELPS are taught alongside regular content standards (TEKS). Every math, science, social studies, and English teacher shares responsibility for language growth.',
    introducedInId: 'texas-elps-2026',
    introducedYear: '2026',
    scope: 'texas',
  },
  {
    id: 'eb-student',
    term: 'Emergent Bilingual (EB) Student',
    shortLabel: 'Emergent Bilingual',
    plainDefinition:
      'The asset-based term Texas uses for students developing English while bringing knowledge and skills from another home language.',
    whyTeachersCare:
      'Calling students “emergent bilingual” reminds us that speaking another language is a strength to build on—not a barrier to fix.',
    introducedInId: 'texas-elps-2026',
    introducedYear: '2026',
    scope: 'texas',
  },
  {
    id: 'pld',
    term: 'Proficiency Level Descriptors (PLDs)',
    shortLabel: 'PLDs',
    plainDefinition:
      'Clear descriptions of what a student learning English can typically understand and produce at each stage of language development.',
    whyTeachersCare:
      'In the revised Texas ELPS, PLDs expand from four levels to five and include subject-specific examples so teachers can tailor scaffolds accurately.',
    introducedInId: 'texas-elps-2026',
    introducedYear: '2026',
    scope: 'texas',
  },
];

export const KEY_TERMS_MAP: Record<string, KeyTermDefinition> = Object.fromEntries(
  KEY_TERMS.map((item) => [item.id, item])
);

export const MILESTONES: Milestone[] = [
  {
    id: 'civil-rights-1964',
    stepNumber: 1,
    year: '1964',
    railLabel: '1964',
    shortTitle: 'Civil Rights Act (Title VI)',
    fullTitle: 'Civil Rights Act of 1964 — Title VI',
    jurisdiction: 'federal',
    jurisdictionLabel: 'Federal Law',
    authority: 'U.S. Congress · Enforced by OCR & DOJ',
    legalCitation: '42 U.S.C. § 2000d',
    imageUrl: img1964TitleVi,
    imageAlt:
      'Warm gouache editorial illustration of diverse students carrying notebooks walking together up stone steps into a sunlit 1960s brick public school framed by oak trees.',
    figureCaption:
      'Fig. 1 — Title VI tied federal education funding directly to equal, non-discriminatory access for every student.',
    oneLineHook: 'No public school taking federal money can shut students out based on race, color, or national origin.',
    plainSummary: [
      'Before 1964, many schools legally kept students apart or offered unequal classrooms based on race or family background.',
      'Title VI drew a clear line: if a school accepts federal dollars, it must give every student fair access to classes, programs, and school life.',
      'It became the legal foundation for decades of civil rights protections that followed—including language support and shared-ancestry harassment protections.',
    ],
    beforeAndAfter: {
      before:
        'States and districts often maintained segregated buildings, unequal resources, or unfair tracking with limited federal enforcement.',
      after:
        'Schools risked losing federal funding if they discriminated by race, color, or national origin—giving families a powerful way to hold districts accountable.',
    },
    whyItMatters: [
      'Title VI works like a promise attached to public funding. Public K-12 districts, charter schools, and colleges rely on federal funds for everything from school lunches to library books.',
      'It protects far more than who gets to walk through the front door. It covers course placement, counseling, athletics, grading, discipline, and protection from hostile school environments.',
      'Ten years later, the Supreme Court used Title VI to decide Lau v. Nichols—proving how this single 1964 rule opened the door for multilingual learners too.',
    ],
    classroom: {
      setting: 'High school counseling & course placement',
      situation:
        'Imagine a ninth-grader who moved from another country and earns strong math scores, yet is automatically placed into a lower-level algebra class without reviewing her transcripts.',
      howLawHelps:
        'Under Title VI, schools cannot sort students into tracks or exclude them from advanced coursework based on national origin, race, or assumptions about their background.',
      teacherTakeaway:
        'Check your own roster and referral habits. Ask who is getting invited to honors classes, leadership roles, and clubs—and who might be quietly overlooked.',
    },
    keyTermIds: ['title-vi', 'ocr'],
    reflectionPrompt:
      'Think about one school routine—like honors recommendations, club sign-ups, or discipline referrals. How does Title VI show up in everyday decisions you make?',
    sources: [
      {
        title: 'Title VI and Race, Color, or National Origin Discrimination',
        agency: 'U.S. Department of Education — Office for Civil Rights',
        url: 'https://www.ed.gov/laws-and-policy/civil-rights-laws/title-vi',
        description:
          'Plain-language overview of what Title VI covers in K-12 and higher education, plus how OCR enforces it.',
      },
      {
        title: 'Title VI of the Civil Rights Act of 1964',
        agency: 'U.S. Department of Justice — Civil Rights Division',
        url: 'https://www.justice.gov/crt/fcs/TitleVI',
        description:
          'Federal coordination resources, statutory summary, and agency guidance on non-discrimination in federally funded programs.',
      },
    ],
  },
  {
    id: 'section-504-1973',
    stepNumber: 2,
    year: '1973',
    railLabel: '1973',
    shortTitle: 'Section 504',
    fullTitle: 'Section 504 of the Rehabilitation Act',
    jurisdiction: 'federal',
    jurisdictionLabel: 'Federal Law',
    authority: 'U.S. Congress · Enforced by OCR',
    legalCitation: '29 U.S.C. § 794 · 34 C.F.R. Part 104',
    imageUrl: img1973Hallway,
    imageAlt:
      'Warm gouache editorial illustration of a smiling student independently using a manual wheelchair along a flat, sunlit 1970s school hallway beside three diverse friends walking and chatting together with books and folders.',
    figureCaption:
      'Fig. 2 — Section 504 was the first federal civil rights law to prohibit disability discrimination in federally funded schools.',
    oneLineHook: 'Disability should never stop a student from having an equal chance to learn and participate at school.',
    plainSummary: [
      'Section 504 was the very first federal civil rights law protecting people with disabilities from discrimination.',
      'It says public schools receiving federal funds must meet the needs of students with disabilities just as adequately as they meet the needs of students without disabilities.',
      'For many students—like those with asthma, diabetes, ADHD, anxiety, or dyslexia—a 504 Plan removes barriers without pulling them out of regular classes.',
    ],
    beforeAndAfter: {
      before:
        'A student with a chronic health condition, a mobility disability, or a learning or attention difference could legally be turned away, excluded from field trips, or told to “just keep up.”',
      after:
        'Schools must provide a Free Appropriate Public Education (FAPE) through accommodations, aids, and accessible spaces so every student can join in.',
    },
    whyItMatters: [
      'Section 504 uses a broad definition of disability. It protects any student with a physical or mental disability—including chronic health conditions, mobility disabilities, mental health conditions, and learning differences—that substantially affects a major life activity such as learning, reading, breathing, seeing, or concentrating.',
      'Unlike IDEA (which you’ll explore in 1975), a student does not need specialized special education instruction to qualify for Section 504.',
      'It covers the entire school experience: regular classrooms, lunchrooms, athletics, concerts, clubs, and school-sponsored trips.',
    ],
    classroom: {
      setting: '5th-grade science lab & state testing',
      situation:
        'A bright student with Type 1 diabetes needs to check his blood sugar during class and have snacks available. Another student who experiences test anxiety has a hard time showing what she knows under strict time limits.',
      howLawHelps:
        'Neither student needs specialized reading or math instruction, so they may not have an IEP. Through a 504 Plan, both receive legally protected accommodations—unrestricted nurse access and extended testing time in a quiet room.',
      teacherTakeaway:
        'A 504 Plan isn’t about lowering expectations. It’s about leveling the playing field so students can show what they actually know.',
    },
    keyTermIds: ['section-504', '504-plan', 'fape'],
    reflectionPrompt:
      'Have you ever seen a student struggle because of a barrier in the environment—not their ability? What small accommodation changed their day?',
    sources: [
      {
        title: 'Disability Discrimination & Section 504 Overview',
        agency: 'U.S. Department of Education — Office for Civil Rights',
        url: 'https://www.ed.gov/laws-and-policy/civil-rights-laws/disability-discrimination',
        description:
          'Official guidance explaining how Section 504 protects students with disabilities in elementary, secondary, and college settings.',
      },
      {
        title: 'FAQ: Section 504 Free Appropriate Public Education (FAPE)',
        agency: 'U.S. Department of Education — Office for Civil Rights',
        url: 'https://www.ed.gov/laws-and-policy/civil-rights-laws/disability-discrimination/frequently-asked-questions-section-504-free-appropriate-public-education-fape',
        description:
          'Clear answers to common school questions about evaluations, 504 Plans, and providing FAPE in K-12 schools.',
      },
    ],
  },
  {
    id: 'lau-eeoa-1974',
    stepNumber: 3,
    year: '1974',
    railLabel: '1974',
    shortTitle: 'Lau v. Nichols & EEOA',
    fullTitle: 'Lau v. Nichols & the Equal Educational Opportunities Act',
    jurisdiction: 'federal',
    jurisdictionLabel: 'Federal Law & Court Ruling',
    authority: 'U.S. Supreme Court (Jan. 1974) · U.S. Congress (Aug. 1974)',
    legalCitation: '414 U.S. 563 · 20 U.S.C. § 1703(f)',
    imageUrl: img1974LauEeoa,
    imageClassName: 'scale-[1.16] object-center',
    imageAlt:
      'Warm gouache editorial illustration of a diverse 1970s San Francisco elementary classroom table where a teacher shares picture books, globes, and visual cards with a Chinese American student and classmates.',
    figureCaption:
      'Fig. 3 — Same desk and same textbook does not equal equal access if a student cannot yet understand the language of instruction.',
    oneLineHook: 'Handing every student the same English textbook isn’t fairness when some students are still learning English.',
    plainSummary: [
      'In January 1974, the U.S. Supreme Court ruled 9–0 in favor of Chinese-speaking students in San Francisco who were placed in English-only classrooms with zero language support.',
      'The Court’s takeaway was unforgettable: giving students identical books and teachers doesn’t create equal opportunity if they cannot understand the lesson.',
      'Seven months later, Congress passed the Equal Educational Opportunities Act (EEOA), writing that duty directly into federal law for states and school districts nationwide.',
    ],
    beforeAndAfter: {
      before:
        'Students who spoke another language at home were often left to “sink or swim” in English-only classes without targeted language help.',
      after:
        'Schools must take active, appropriate steps to overcome language barriers—meaning language support is a civil right, not an optional extra.',
    },
    whyItMatters: [
      'Lau v. Nichols connected directly back to Title VI of the 1964 Civil Rights Act. Ignoring a student’s language need amounted to national origin discrimination.',
      'The EEOA strengthened that ruling by explicitly requiring every state and public school agency to help students participate equally in instruction—no matter what language they speak at home.',
      'Together, these two 1974 milestones built the legal foundation for modern bilingual education, ESL instruction, and Texas’s ELPS.',
    ],
    classroom: {
      setting: '4th-grade social studies lesson',
      situation:
        'A student who recently arrived from Vietnam sits quietly during a lecture about Texas history. She understands complex ideas in Vietnamese, but rapid English vocabulary makes the worksheet unreadable.',
      howLawHelps:
        'Under Lau and the EEOA, the school cannot simply grade her down and wait for her to catch up. She must receive language instruction and classroom scaffolds—such as visual timelines, sentence frames, and key vocabulary supports.',
      teacherTakeaway:
        'Equal treatment isn’t always identical treatment. When you pair content with visuals, modeling, and structured talk, you honor both rigor and access.',
    },
    keyTermIds: ['eeoa', 'title-vi'],
    reflectionPrompt:
      'Think of one lesson you teach often. How would a student who speaks little English follow the big idea without simplifying the thinking?',
    sources: [
      {
        title: 'Lau v. Nichols, 414 U.S. 563 (1974)',
        agency: 'U.S. Supreme Court (via Justia)',
        url: 'https://supreme.justia.com/cases/federal/us/414/563/',
        description:
          'Full text of the unanimous 1974 Supreme Court decision establishing meaningful language access for students.',
      },
      {
        title: 'Equal Educational Opportunities Act of 1974',
        agency: 'U.S. Department of Justice — Civil Rights Division',
        url: 'https://www.justice.gov/crt/equal-educational-opportunities-act',
        description:
          'Overview of Section 1703(f) and federal enforcement protecting English learners and preventing unlawful segregation.',
      },
    ],
  },
  {
    id: 'idea-1975',
    stepNumber: 4,
    year: '1975',
    railLabel: '1975',
    shortTitle: 'EAHCA (Later IDEA)',
    fullTitle: 'Education for All Handicapped Children Act (Later IDEA)',
    jurisdiction: 'federal',
    jurisdictionLabel: 'Federal Law',
    authority: 'U.S. Congress · Public Law 94-142 (Renamed IDEA in 1990)',
    legalCitation: '20 U.S.C. § 1400 et seq.',
    imageUrl: img1975Idea,
    imageAlt:
      'Warm gouache editorial illustration of parents, a general education teacher, a specialist, and a smiling young student collaborating around a round wooden table in a sunlit school library.',
    figureCaption:
      'Fig. 4 — Public Law 94-142 turned exclusion into belonging by guaranteeing a team-built, individualized education plan.',
    oneLineHook: 'Before 1975, most children with disabilities were kept out of public school entirely—this law opened the classroom door.',
    plainSummary: [
      'Before this law passed, U.S. public schools educated only about 1 in 5 children with disabilities. Roughly 1.8 million children were shut out altogether.',
      'Congress stepped in with Public Law 94-142 (originally titled using the outdated term “handicapped”) and later renamed it the Individuals with Disabilities Education Act (IDEA) in 1990—guaranteeing eligible children a free, tailored public education.',
      'It introduced two tools every K-12 teacher knows today: the Individualized Education Program (IEP) and the Least Restrictive Environment (LRE).',
    ],
    beforeAndAfter: {
      before:
        'Many states had laws allowing schools to turn away students who were deaf, blind, or had intellectual, learning, or mental health disabilities.',
      after:
        'Public schools must find, evaluate, and serve eligible students ages 3–21 alongside their peers whenever appropriate—with parents as equal partners.',
    },
    whyItMatters: [
      'IDEA transformed special education from charity into a guaranteed right backed by federal funding and clear legal safeguards.',
      'It requires schools to actively identify students who may benefit from support (“Child Find”) rather than waiting for families to figure out the system alone.',
      'Just as importantly, it puts parents at the decision-making table as equal partners—not just polite listeners who sign a form at the end of a meeting.',
    ],
    classroom: {
      setting: '3rd-grade reading & math classroom',
      situation:
        'Maya is a student with a learning difference who benefits from extra time and audio support when decoding printed text, and she loves science experiments and explains ideas brilliantly out loud.',
      howLawHelps:
        'Her team—parents, general ed teacher, and special education teacher—creates an IEP. Maya stays in her regular 3rd-grade class (LRE) with targeted reading support, audiobooks during science, and clear annual goals.',
      teacherTakeaway:
        'Special education is a service, not a room. When general and special educators collaborate closely, every learner in the room benefits.',
    },
    keyTermIds: ['idea', 'iep', 'lre', 'fape'],
    reflectionPrompt:
      'What does true partnership look like during an IEP meeting so families feel heard as experts on their own child?',
    sources: [
      {
        title: 'About IDEA — History and Overview',
        agency: 'U.S. Department of Education — OSEP',
        url: 'https://sites.ed.gov/idea/about-idea/',
        description:
          'Official history of Public Law 94-142, the 1990 renaming to IDEA, and how Parts B, C, and D serve children today.',
      },
      {
        title: 'IDEA Statute and Core Principles',
        agency: 'U.S. Department of Education',
        url: 'https://sites.ed.gov/idea/',
        description:
          'Central federal portal for current IDEA regulations, parent resources, and educator guidance.',
      },
    ],
  },
  {
    id: 'ada-1990',
    stepNumber: 5,
    year: '1990',
    railLabel: '1990',
    shortTitle: 'Americans with Disabilities Act',
    fullTitle: 'Americans with Disabilities Act (ADA)',
    jurisdiction: 'federal',
    jurisdictionLabel: 'Federal Law',
    authority: 'U.S. Congress · Enforced by DOJ & OCR',
    legalCitation: '42 U.S.C. § 12101 et seq. (Title II & Title III)',
    imageUrl: img1990AdaFlat,
    imageAlt:
      'Warm gouache editorial illustration of a sunlit modern community school campus courtyard with wide level walkways, a completely flat ground-level circular seating plaza with open benches for easy wheelchair access, and students using mobility aids gathering together.',
    figureCaption:
      'Fig. 5 — The ADA broadened accessibility from school funding rules into a full civil rights promise across public and digital life.',
    oneLineHook: 'Access isn’t just about ramps and classrooms—it covers communication, public spaces, and today’s digital tools too.',
    plainSummary: [
      'Signed in July 1990, the ADA extended disability civil rights protections far beyond programs that take federal money.',
      'For public K-12 schools and universities, Title II guarantees equal access to every program, event, and service—whether or not federal funds pay for it.',
      'Private schools are covered under Title III as places of public accommodation. Today, the ADA also drives accessible websites, apps, and videos.',
    ],
    beforeAndAfter: {
      before:
        'Accessibility rules largely applied only where federal dollars went, leaving gaps in private settings, community venues, and communication tools.',
      after:
        'Nearly all public and private institutions must provide accessible buildings, effective communication, and reasonable policy changes.',
    },
    whyItMatters: [
      'Teachers often wonder how the ADA differs from Section 504. Think of them as close partners: both protect civil rights, while the ADA reaches even wider—covering state/local governments, private businesses, and families attending school events.',
      'It requires “effective communication.” That means a deaf parent at Back-to-School Night deserves a qualified sign language interpreter or captioning.',
      'In modern classrooms, Title II digital accessibility rules mean slide decks, PDFs, school websites, and learning platforms must work with screen readers and captions.',
    ],
    classroom: {
      setting: 'Middle school video project & family night',
      situation:
        'A teacher posts a weekly homework video online and shares a scanned image of a worksheet with no selectable text. Meanwhile, a student’s grandparent who uses a screen reader tries to RSVP for the spring concert.',
      howLawHelps:
        'Under ADA Title II, digital materials and school communications must be accessible—meaning accurate captions on videos, readable text instead of flat image scans, and keyboard-friendly web forms.',
      teacherTakeaway:
        'When you add captions, alt text, and clear headings from the start, you don’t just follow the law—you make learning smoother for everyone.',
    },
    keyTermIds: ['ada', 'section-504'],
    reflectionPrompt:
      'Think about the digital materials you share most often (slides, PDFs, videos). Which one small habit could make them accessible to more learners and families?',
    sources: [
      {
        title: 'Title II: State and Local Governments (Public Schools)',
        agency: 'U.S. Department of Justice — ADA.gov',
        url: 'https://www.ada.gov/topics/title-ii/',
        description:
          'Official guidance on how ADA Title II applies to public school districts, reasonable modifications, and digital accessibility.',
      },
      {
        title: 'ADA Laws, Regulations, and Design Standards',
        agency: 'U.S. Department of Justice — ADA.gov',
        url: 'https://www.ada.gov/law-and-regs/ada/',
        description:
          'Central hub for the ADA statute, Title II/III regulations, and practical compliance updates.',
      },
    ],
  },
  {
    id: 'texas-gt-1990',
    stepNumber: 6,
    year: '1990',
    railLabel: '1990 TX',
    shortTitle: 'Texas G/T State Plan',
    fullTitle: 'Texas Gifted/Talented Education Requirements & State Plan',
    jurisdiction: 'texas',
    jurisdictionLabel: 'Texas State Policy',
    authority: 'Texas Legislature & State Board of Education (SBOE)',
    legalCitation: 'TEC §§ 29.121–29.123 · 19 TAC Ch. 89, Subch. A',
    imageUrl: img1990TxGt,
    imageAlt:
      'Warm gouache editorial illustration of a sunlit Texas school studio with limestone walls where diverse middle school students build a wooden bridge, study botanical specimens, and sketch geometric models with a mentor teacher.',
    figureCaption:
      'Fig. 6 — Following the 1987 statewide service mandate, Texas’s 1990 State Plan set consistent expectations for identifying and challenging G/T learners.',
    oneLineHook: 'Equal access isn’t only about extra support—it also means making sure advanced learners are noticed and challenged.',
    plainSummary: [
      'Texas actually made Gifted and Talented (G/T) services mandatory in 1987. That year, the Texas Legislature passed House Bill 1050 requiring every district to identify and serve G/T students at every grade level.',
      'By 1990, those requirements took practical shape: the State Board of Education adopted the very first Texas State Plan for the Education of Gifted/Talented Students—setting shared standards for districts across Texas.',
      'Today, this framework pushes schools to look fairly for talent across all backgrounds, including multilingual learners and students from under-resourced communities.',
    ],
    historicalDistinction: {
      heading: 'How 1987 and 1990 fit together (and why they’re different)',
      intro:
        'It’s easy to blend these two dates together, because 1987 passed the rule and 1990 built the roadmap to carry it out:',
      items: [
        {
          year: '1987',
          label: 'The Service Mandate (HB 1050)',
          detail:
            'The 70th Texas Legislature changed G/T programs from optional to required. Every Texas public school district had to identify and serve G/T students across all grade levels (phased in for full K–12 service by the 1990–1991 school year).',
        },
        {
          year: '1990',
          label: 'The First Texas State Plan (SBOE)',
          detail:
            'The State Board of Education adopted the inaugural Texas State Plan for the Education of Gifted/Talented Students—turning the broad 1987 mandate into clear statewide standards for fair assessment, service design, curriculum, family engagement, and teacher training.',
        },
      ],
    },
    beforeAndAfter: {
      before:
        'Before 1987, G/T programs in Texas were optional. Whether a student got deeper learning depended completely on which zip code they lived in.',
      after:
        'With the 1987 mandate and 1990 State Plan, every Texas district had to identify G/T students across K–12 and follow shared standards for quality instruction.',
    },
    whyItMatters: [
      'Learner variability goes in every direction. Just as some students need scaffolds to reach grade-level goals, others need greater depth and complexity so they keep growing.',
      'The State Plan helps ensure identification doesn’t rely on a single test score or only teacher nominations—which historically missed many emergent bilingual students, students with disabilities (“twice-exceptional” learners), and low-income youth.',
      'It also explains why many Texas teachers complete foundational G/T training hours and annual updates to differentiate inside everyday classrooms.',
    ],
    classroom: {
      setting: '2nd-grade bilingual math class',
      situation:
        'Mateo finishes grade-level addition tasks in two minutes and draws intricate symmetry patterns in his notebook margins. Because he is still developing academic English, no one has considered him for G/T screening.',
      howLawHelps:
        'Texas G/T rules require districts to assess students fairly across populations—including using measures that don’t penalize developing English—and provide differentiated learning opportunities rather than just extra drill sheets.',
      teacherTakeaway:
        'Watch for unexpected signs of curiosity, pattern-finding, and humor. Giving advanced thinkers open-ended problems keeps them engaged—and expands who gets seen as gifted.',
    },
    keyTermIds: ['gt-texas', 'texas-state-plan-gt'],
    reflectionPrompt:
      'What might a gifted learner look like when they are still learning English—or when they also have ADHD or dyslexia?',
    sources: [
      {
        title: 'Gifted and Talented Education in Texas',
        agency: 'Texas Education Agency (TEA)',
        url: 'https://tea.texas.gov/academics/special-student-populations/gifted-and-talented-education',
        description:
          'Official TEA portal for the Texas State Plan for the Education of G/T Students, teacher requirements, and family toolkits.',
      },
      {
        title: '19 TAC Chapter 89, Subchapter A — Gifted/Talented Education',
        agency: 'Texas Administrative Code (via Cornell Legal Information Institute)',
        url: 'https://www.law.cornell.edu/regulations/texas/title-19/part-2/chapter-89/subchapter-A',
        description:
          'Official State Board of Education rules on student assessment, service design, curriculum, and teacher qualifications implementing TEC §§ 29.121–29.123.',
      },
    ],
  },
  {
    id: 'texas-elps-2026',
    stepNumber: 7,
    year: '2026',
    railLabel: '2026 TX',
    shortTitle: 'Revised Texas ELPS',
    fullTitle: 'Revised Texas English Language Proficiency Standards (ELPS)',
    jurisdiction: 'texas',
    jurisdictionLabel: 'Texas State Policy',
    authority: 'Texas State Board of Education (Adopted 2024 · Implemented 2026–27)',
    legalCitation: '19 TAC Ch. 120, Subch. B (§§ 120.20–120.21)',
    imageUrl: img2026TxElps,
    imageAlt:
      'Warm gouache editorial illustration of a smiling teacher sitting beside an emergent bilingual student at a sunlit Texas classroom desk, pointing to visual science cards and an open illustrated notebook with colored pencils and small hands-on models.',
    figureCaption:
      'Fig. 7 — The revised Texas ELPS help teachers pair everyday visuals, modeling, and grade-level content so emergent bilingual learners build English in every subject.',
    oneLineHook: 'More than 50 years after Lau v. Nichols, Texas updated its classroom roadmap for emergent bilingual learners.',
    plainSummary: [
      'Texas’s English Language Proficiency Standards (ELPS) tell teachers how to build listening, speaking, reading, and writing skills inside every subject—from math to art.',
      'After adopting the revised standards in September 2024 (and moving them into a new rule chapter effective February 2025), Texas set full classroom implementation for the 2026–2027 school year.',
      'The update gives teachers a clearer lens: five proficiency levels instead of four, separate K–3 and 4–12 grade bands, and subject-specific descriptions of student growth.',
    ],
    historicalDistinction: {
      heading: 'Adoption vs. Classroom Rollout',
      intro:
        'Big state curriculum updates happen in stages so districts have time to retrain teachers and update materials:',
      items: [
        {
          year: 'Sept 2024',
          label: 'SBOE Adoption',
          detail:
            'The State Board of Education voted to adopt the revised K–12 ELPS under a new dedicated home: 19 TAC Chapter 120, Subchapter B (effective in rule February 2, 2025).',
        },
        {
          year: '2026–2027',
          label: 'Full Classroom Implementation',
          detail:
            'Texas schools transition completely from the legacy ELPS (19 TAC §74.4) to the new K–3 (§120.20) and Grades 4–12 (§120.21) standards, accompanied by TEA’s new online ELPS Guide.',
        },
      ],
    },
    beforeAndAfter: {
      before:
        'Legacy ELPS (19 TAC §74.4) grouped K–12 together with four broad proficiency levels—making early primary growth and high school academic language harder to distinguish.',
      after:
        'Revised ELPS (19 TAC Chapter 120) separate K–3 from Grades 4–12, introduce five clearer levels (starting with Pre-Production), and add subject-specific descriptions for ELAR, Math, Science, and Social Studies.',
    },
    whyItMatters: [
      'The new “Pre-Production” level recognizes something teachers see all the time: brand-new English learners absorb a lot through listening and gestures even before they speak out loud.',
      'Separating K–3 from Grades 4–12 respects how differently a kindergartner and a tenth-grader use language.',
      'Because descriptors are now tailored to Math, Science, Social Studies, and English Language Arts, every content teacher can spot realistic next steps—not guess from vague general statements.',
    ],
    classroom: {
      setting: '7th-grade science lab with a newcomer student',
      situation:
        'Sofia arrived in Texas three weeks ago speaking Spanish. During a unit on ecosystems, she quietly observes the food web diagram and matches picture cards accurately—even though she doesn’t yet write full English sentences.',
      howLawHelps:
        'Under the revised Grades 4–12 ELPS, Sofia’s teacher can look specifically at Science Proficiency Level Descriptors at the Pre-Production or Beginning stage—giving credit for what she understands through visuals while modeling short academic sentence frames.',
      teacherTakeaway:
        'Language learning happens inside real curiosity. Write one clear language goal beside your content goal each day—so students learn English while doing meaningful grade-level thinking.',
    },
    keyTermIds: ['elps', 'eb-student', 'pld'],
    reflectionPrompt:
      'Why does adding a distinct “Pre-Production” stage help teachers respond with patience and accuracy during a student’s first months in English?',
    sources: [
      {
        title: 'English Language Proficiency Standards (ELPS)',
        agency: 'Texas Education Agency (TEA)',
        url: 'https://tea.texas.gov/academics/curriculum-standards/english-language-proficiency-standards-elps',
        description:
          'Official TEA page detailing the transition from 19 TAC §74.4 to Chapter 120 and the 2026–2027 implementation timeline.',
      },
      {
        title: 'TXEL — Texas Emergent Bilingual Support Portal',
        agency: 'Texas Education Agency (TXEL.org)',
        url: 'https://txel.org',
        description:
          'Practical teacher tools, ELPS Academy trainings, linguistic accommodations, and classroom resources for serving emergent bilingual learners.',
      },
    ],
  },
];

export interface ComparisonRow {
  framework: string;
  scope: string;
  whoItCovers: string;
  documentYouSee: string;
  everydayClassroomFocus: string;
  milestoneId: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    framework: 'Section 504 (1973)',
    scope: 'Federal · Federally funded schools',
    whoItCovers:
      'Students with a physical or mental disability—including chronic health conditions, mobility disabilities, mental health conditions, and learning differences—that substantially affects a major life activity such as learning, breathing, seeing, or focusing.',
    documentYouSee: '504 Plan',
    everydayClassroomFocus:
      'Accommodations and equal access inside regular school settings—without needing specialized special education instruction.',
    milestoneId: 'section-504-1973',
  },
  {
    framework: 'IDEA (1975 / renamed 1990)',
    scope: 'Federal · Special education law',
    whoItCovers:
      'Eligible children ages 3–21 with specific qualifying disabilities who need specialized instruction to benefit from school.',
    documentYouSee: 'IEP (Individualized Education Program)',
    everydayClassroomFocus:
      'Individualized goals, specialized instruction, related services, parent partnership, and learning in the Least Restrictive Environment.',
    milestoneId: 'idea-1975',
  },
  {
    framework: 'ADA Title II & III (1990)',
    scope: 'Federal · Public & private life',
    whoItCovers:
      'Broadly protects students, parents, staff, and visitors with disabilities across buildings, events, and digital tools.',
    documentYouSee: 'Accessibility & modification requests (no single school plan)',
    everydayClassroomFocus:
      'Accessible ramps and seating, effective communication (interpreters, captions), and accessible school websites and digital assignments.',
    milestoneId: 'ada-1990',
  },
  {
    framework: 'Texas G/T State Plan (1987 / 1990)',
    scope: 'Texas · Public K–12 districts',
    whoItCovers:
      'Students performing at or showing potential for remarkably high levels of accomplishment compared with peers.',
    documentYouSee: 'Local G/T service plan & differentiation',
    everydayClassroomFocus:
      'Fair identification across all backgrounds, deeper inquiry, accelerated pacing, and creative challenge instead of extra busywork.',
    milestoneId: 'texas-gt-1990',
  },
  {
    framework: 'Revised Texas ELPS (2026–27)',
    scope: 'Texas · All K–12 subjects',
    whoItCovers:
      'Emergent bilingual students who are developing English alongside a home language.',
    documentYouSee: 'LPAC recommendations & TELPAS ratings',
    everydayClassroomFocus:
      'Embedding listening, speaking, reading, and writing scaffolds right inside math, science, social studies, and English lessons.',
    milestoneId: 'texas-elps-2026',
  },
];
