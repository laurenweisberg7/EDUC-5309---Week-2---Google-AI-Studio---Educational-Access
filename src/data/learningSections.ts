export interface ConceptCard {
  id: string;
  label: string;
  shortTag: string;
  scope: 'federal' | 'texas' | 'both';
  coreQuestion: string;
  inPlainWords: string;
  whatItProvides: string[];
  whatItDoesNotMean: string;
  keyLawLabels: string;
  documentLabel: string;
  relatedMilestoneId: string;
  relatedMilestoneLabel: string;
}

export interface MixUpItem {
  id: string;
  question: string;
  shortAnswer: string;
  details: string[];
}

export interface OverlapExample {
  id: string;
  title: string;
  combines: string;
  description: string;
  teacherMove: string;
}

export interface ScenarioChoice {
  id: string;
  text: string;
  isBest: boolean;
  feedback: string;
}

export interface ClassroomScenario {
  id: string;
  number: number;
  title: string;
  gradeAndSubject: string;
  focusArea: string;
  relatedMilestoneId: string;
  relatedMilestoneLabel: string;
  situation: string;
  question: string;
  choices: ScenarioChoice[];
  bigTakeaway: string;
}

export const CONCEPT_CARDS: ConceptCard[] = [
  {
    id: 'special-ed',
    label: 'Special Education (IDEA)',
    shortTag: 'Specialized Instruction',
    scope: 'federal',
    coreQuestion: 'Does this student need specialized teaching tailored to a qualifying disability?',
    inPlainWords:
      'Special education provides specially designed instruction—meaning how, what, or where a skill is taught changes so a student with a qualifying disability can make meaningful progress.',
    whatItProvides: [
      'A team-built Individualized Education Program (IEP) with measurable annual goals',
      'Specialized instruction plus related services (like speech therapy or occupational therapy)',
      'Learning alongside peers without disabilities whenever appropriate (Least Restrictive Environment)',
    ],
    whatItDoesNotMean:
      'It does not mean a separate classroom. Most students with IEPs spend the majority of their day in general education classes with support.',
    keyLawLabels: 'Public Law 94-142 (1975) · IDEA',
    documentLabel: 'IEP (Individualized Education Program)',
    relatedMilestoneId: 'idea-1975',
    relatedMilestoneLabel: '1975 IDEA milestone',
  },
  {
    id: 'section-504',
    label: 'Section 504 (and ADA)',
    shortTag: 'Equal Access & Accommodations',
    scope: 'federal',
    coreQuestion: 'What barrier is getting in this student’s way of accessing the same school experience?',
    inPlainWords:
      'Section 504 protects any student with a physical or mental disability—including chronic health conditions, mobility disabilities, mental health conditions, and learning differences—that substantially affects a major life activity like breathing, reading, seeing, walking, or focusing, by removing barriers to equal access.',
    whatItProvides: [
      'A written 504 Plan with legally protected accommodations (extra time, medical check-ins, seating)',
      'Equal access to classes, testing, field trips, clubs, and athletics',
      'Alongside ADA Title II, accessible buildings, effective communication (interpreters), and digital tools',
    ],
    whatItDoesNotMean:
      'It does not require specialized instruction or lower grade-level goals. Students on a 504 Plan learn the same curriculum with fair access.',
    keyLawLabels: 'Section 504 (1973) · ADA (1990)',
    documentLabel: '504 Plan (+ ADA accessibility duties)',
    relatedMilestoneId: 'section-504-1973',
    relatedMilestoneLabel: '1973 Section 504 milestone',
  },
  {
    id: 'language-access',
    label: 'Language Access',
    shortTag: 'Meaningful Participation',
    scope: 'both',
    coreQuestion: 'Can this student understand the lesson and build English while learning grade-level content?',
    inPlainWords:
      'Language access ensures students who speak another language at home aren’t left behind in English-only classrooms. Schools must actively bridge language barriers across every subject.',
    whatItProvides: [
      'Title VI & EEOA protection against national origin discrimination and “sink or swim” classrooms',
      'In Texas, ELPS integrated into math, science, social studies, and English lessons',
      'Scaffolds like visuals, modeling, sentence frames, and structured partner talk—honoring home languages as strengths',
    ],
    whatItDoesNotMean:
      'Learning English is not a disability. Quietness or reading errors in a new language should never automatically trigger a special education referral.',
    keyLawLabels: 'Title VI (1964) · Lau & EEOA (1974) · TX ELPS (2026)',
    documentLabel: 'LPAC supports & TELPAS ratings',
    relatedMilestoneId: 'lau-eeoa-1974',
    relatedMilestoneLabel: '1974 Lau & EEOA milestone',
  },
  {
    id: 'gifted-talented',
    label: 'Gifted & Talented (G/T)',
    shortTag: 'Depth & Challenge',
    scope: 'texas',
    coreQuestion: 'Does this student need greater depth, complexity, or pacing to keep growing?',
    inPlainWords:
      'Texas requires every public district to identify and serve students performing at—or showing potential for—remarkably high levels of accomplishment compared with peers of similar age, experience, or environment.',
    whatItProvides: [
      'Fair identification looking beyond a single test score or English fluency',
      'Differentiated curriculum, open-ended inquiry, and advanced pacing across K–12',
      'Consistency guided by the Texas State Plan and foundational teacher G/T training',
    ],
    whatItDoesNotMean:
      'It is not just handing fast finishers extra worksheets or making them tutor classmates. And G/T is not limited to students who get straight A’s.',
    keyLawLabels: 'TX HB 1050 (1987) · TX State Plan (1990)',
    documentLabel: 'Local G/T service plan & differentiation',
    relatedMilestoneId: 'texas-gt-1990',
    relatedMilestoneLabel: '1990 Texas G/T milestone',
  },
];

export const COMMON_MIX_UPS: MixUpItem[] = [
  {
    id: 'iep-vs-504',
    question: 'What is the biggest difference between an IEP and a 504 Plan?',
    shortAnswer: 'Specialized instruction vs. equal access accommodations.',
    details: [
      'Both protect students with disabilities and guarantee a Free Appropriate Public Education (FAPE).',
      'An IEP (under IDEA) adds specialized instruction and annual goals because the disability affects how the student learns—not just how they access the classroom.',
      'A 504 Plan provides accommodations (like frequent breaks, insulin access, or extended time) so a student can access the standard curriculum fairly.',
    ],
  },
  {
    id: 'accommodation-vs-modification',
    question: 'How do accommodations differ from modifications?',
    shortAnswer: 'How a student learns vs. what a student is expected to master.',
    details: [
      'An accommodation changes the path—not the destination. For example, reading a math word problem aloud or giving extra time keeps the grade-level standard the same.',
      'A modification changes the learning target itself—such as shortening the required concepts or working on an earlier skill level. Modifications are typically written into an IEP, not a 504 Plan.',
    ],
  },
  {
    id: 'language-vs-disability',
    question: 'When a multilingual student struggles in English, how do we tell if it’s language or a disability?',
    shortAnswer: 'Start by checking growth with strong language supports—never assume disability first.',
    details: [
      'Emerging English learners often read slowly, stay quiet, or mix up vocabulary simply because they are acquiring a second language—a completely typical process.',
      'Schools look at how the student performs in their home language, compare progress with peers from similar language backgrounds, and try strong ELPS scaffolds first before considering a disability evaluation.',
      'That said, multilingual students CAN also have disabilities—they should never be denied evaluation solely because they are learning English.',
    ],
  },
  {
    id: '504-vs-ada',
    question: 'If a school already follows Section 504, why does the ADA matter too?',
    shortAnswer: 'The ADA reaches wider—covering all public services, parents, and digital tools.',
    details: [
      'Section 504 applies to programs that receive federal funding (like public school districts).',
      'ADA Title II applies to public entities whether or not specific funds pay for an activity—and covers effective communication with families (such as ASL interpreters at concerts), private schools under Title III, and accessible websites and videos.',
    ],
  },
];

export const OVERLAP_EXAMPLES: OverlapExample[] = [
  {
    id: 'twice-exceptional',
    title: 'Twice-Exceptional (2e): G/T + IEP or 504',
    combines: 'Gifted & Talented + Disability Support',
    description:
      'A student might reason at a high-school level in science while also navigating dyslexia or ADHD, which can make timed written tasks harder to complete. Sometimes strengths hide the disability—or unmet access needs hide the gift.',
    teacherMove:
      'Offer complex thinking tasks alongside supports like speech-to-text, audio texts, or extra time.',
  },
  {
    id: 'eb-gt',
    title: 'Emergent Bilingual + G/T',
    combines: 'Language Access + Gifted & Talented',
    description:
      'A student who is brand-new to English can still think rapidly, spot intricate math patterns, and design creative solutions. Limited English should never block G/T screening.',
    teacherMove:
      'Look at visual puzzles, problem-solving, and home-language strengths when considering G/T referrals.',
  },
  {
    id: 'eb-iep',
    title: 'Emergent Bilingual + IEP',
    combines: 'Language Access + Special Education',
    description:
      'Some students legitimately qualify for both English language services and specialized instruction under IDEA. Receiving one service never cancels out the right to the other.',
    teacherMove:
      'Coordinate closely between the LPAC and IEP teams so goals honor both language growth and disability supports.',
  },
];

export const CLASSROOM_SCENARIOS: ClassroomScenario[] = [
  {
    id: 'scenario-diabetes-camp',
    number: 1,
    title: 'Preparing for Overnight Science Camp',
    gradeAndSubject: '5th Grade · Science',
    focusArea: 'Section 504 vs. Informal Supports',
    relatedMilestoneId: 'section-504-1973',
    relatedMilestoneLabel: '1973 Section 504 milestone',
    situation:
      'Your 5th-grade class is heading to a three-day outdoor science camp next month. One student, Jordan, has Type 1 diabetes. He earns strong grades and loves science, so he has never needed special education classes—but he must check his blood sugar regularly and have fast-acting snacks nearby on hikes and during meals.',
    question: 'As Jordan’s teacher, what is the best way to handle this trip?',
    choices: [
      {
        id: 'a',
        text: 'Work with the school nurse and 504 team to ensure written accommodations cover the camp—including trained staff, snack access, and monitoring.',
        isBest: true,
        feedback:
          'Yes! Under Section 504, Jordan has the right to participate equally in school-sponsored field trips just like his peers. A written 504 Plan (with a clear health plan) ensures trained support travels with him—no specialized IEP required and no burden placed on his family.',
      },
      {
        id: 'b',
        text: 'Ask Jordan’s parent to come along as a volunteer chaperone so someone familiar can manage his blood sugar during camp.',
        isBest: false,
        feedback:
          'Even if a parent volunteers willingly, schools cannot require a family member to attend as a condition for a student joining a school-sponsored trip. That puts the burden of access on the family instead of the school.',
      },
      {
        id: 'c',
        text: 'Submit a referral for an IEP under IDEA so Jordan can qualify for a dedicated special education paraprofessional at camp.',
        isBest: false,
        feedback:
          'Jordan is thriving academically and does not need specialized instruction. Because IDEA is specifically for students needing specially designed instruction, Section 504 is the appropriate framework for medical accommodations and equal access.',
      },
      {
        id: 'd',
        text: 'Keep extra juice boxes in your backpack and quietly check in with Jordan yourself throughout the hikes.',
        isBest: false,
        feedback:
          'Your care and readiness are wonderful, but informal favors aren’t enough protection. If a substitute or different activity leader steps in, Jordan’s medical safety shouldn’t depend on one teacher’s memory.',
      },
    ],
    bigTakeaway:
      'Section 504 covers the entire school experience—including field trips, buses, and clubs—without requiring a family to pay or chaperone.',
  },
  {
    id: 'scenario-newcomer-quiz',
    number: 2,
    title: 'Low Quiz Scores Four Months After Arriving',
    gradeAndSubject: '4th Grade · Science',
    focusArea: 'Language Access vs. Special Education',
    relatedMilestoneId: 'lau-eeoa-1974',
    relatedMilestoneLabel: '1974 Lau & EEOA milestone',
    situation:
      'Elena moved to your Texas school from Guatemala four months ago speaking Spanish. During hands-on electricity labs, she lights the bulb quickly and explains circuits accurately in Spanish to a classmate. On Friday’s written multiple-choice English quiz, though, she misses nearly half the questions.',
    question: 'What should your next step be as her teacher?',
    choices: [
      {
        id: 'a',
        text: 'Excuse her from science quizzes until next year so the low scores don’t discourage her while she focuses on English class.',
        isBest: false,
        feedback:
          'Removing her from content assessments lowers expectations and cuts her off from meaningful grade-level science learning. Under Lau v. Nichols and the EEOA, students deserve access to the content—not exemption from it.',
      },
      {
        id: 'b',
        text: 'Refer Elena for a special education evaluation right away so she can receive reading and comprehension pull-out support.',
        isBest: false,
        feedback:
          'Elena is showing strong conceptual understanding during hands-on work—pointing to a language barrier, not a disability. Jumping straight to a special education referral after only four months risks misidentifying typical language acquisition as a disability.',
      },
      {
        id: 'c',
        text: 'Give her the exact same quiz in English as everyone else, but gently adjust her grade at the end of the quarter based on effort.',
        isBest: false,
        feedback:
          'While kind, bumping up a grade doesn’t solve the real barrier. Giving identical unsupported tests and guessing at effort grades prevents Elena from actually practicing academic English and showing what she truly understands.',
      },
      {
        id: 'd',
        text: 'Pair the science lesson with language scaffolds—visual diagrams, key word banks, and oral or pictorial ways to show mastery—while tracking her progress.',
        isBest: true,
        feedback:
          'Exactly right! Under Title VI, the EEOA, and Texas ELPS, Elena deserves meaningful access to grade-level science right now. Visual supports, structured vocabulary, and flexible ways to demonstrate understanding separate her science knowledge from her still-developing English.',
      },
    ],
    bigTakeaway:
      'Struggling with an unsupported English test is often a sign to strengthen language access—not to lower expectations or assume a disability.',
  },
  {
    id: 'scenario-reading-decoding',
    number: 3,
    title: 'Persistent Reading Challenges Despite Support',
    gradeAndSubject: '2nd Grade · Literacy',
    focusArea: 'IDEA & Child Find vs. Wait-and-See',
    relatedMilestoneId: 'idea-1975',
    relatedMilestoneLabel: '1975 IDEA milestone',
    situation:
      'Marcus is a curious, talkative 2nd-grader who speaks English at home. When you read stories aloud, he predicts plots and makes thoughtful connections. Still, after four months of daily small-group phonics instruction, he is still finding it hard to blend simple three-letter words and prefers not to read independently.',
    question: 'What is the most appropriate course of action?',
    choices: [
      {
        id: 'a',
        text: 'Wait until the end of 3rd grade to refer him, since many developing readers catch up naturally once books become more engaging.',
        isBest: false,
        feedback:
          'Waiting another year delays critical help during peak reading-foundation years. Schools have an active obligation under IDEA (“Child Find”) to identify and evaluate students who show signs of a possible disability.',
      },
      {
        id: 'b',
        text: 'Meet with Marcus’s family to share what you’ve tried and begin the team process to evaluate whether he qualifies for specialized instruction under IDEA.',
        isBest: true,
        feedback:
          'Well done! Sharing specific observations and inviting his family in as equal partners respects IDEA’s core promise. A full evaluation helps the team discover whether Marcus needs an IEP with specialized, structured reading instruction—not just workarounds.',
      },
      {
        id: 'c',
        text: 'Recommend repeating 2nd grade next year so he gets more time to build phonics skills with the same curriculum.',
        isBest: false,
        feedback:
          'Simply repeating the same instruction rarely resolves an underlying reading disability—and it doesn’t trigger the legal evaluation or specialized supports Marcus might have a right to receive.',
      },
      {
        id: 'd',
        text: 'Offer Marcus audiobooks during reading time under a 504 Plan so he can keep up with classmates without extra stress.',
        isBest: false,
        feedback:
          'Audiobooks are a helpful access tool, and he may benefit from them—but accommodations alone don’t teach decoding. Because Marcus may need specialized reading instruction, a comprehensive evaluation under IDEA should be explored.',
      },
    ],
    bigTakeaway:
      'When consistent classroom interventions aren’t enough, IDEA’s Child Find duty means partnering with families to evaluate—not waiting it out.',
  },
  {
    id: 'scenario-deaf-parent-ada',
    number: 4,
    title: 'Back-to-School Night & Weekly Videos',
    gradeAndSubject: '7th Grade · English',
    focusArea: 'ADA Title II & Effective Communication',
    relatedMilestoneId: 'ada-1990',
    relatedMilestoneLabel: '1990 ADA milestone',
    situation:
      'A week before Back-to-School Night, a parent emails to let you know she is Deaf and requests an American Sign Language (ASL) interpreter for the evening. At the same time, you realize the short homework recap videos you record and post online each week don’t have captions.',
    question: 'How should you respond to make both the event and your videos accessible?',
    choices: [
      {
        id: 'a',
        text: 'Ask her 7th-grade daughter to sit beside her during the event and interpret the presentation, since they already communicate easily.',
        isBest: false,
        feedback:
          'Asking a student to interpret for a parent puts the child in an unfair adult role and raises privacy and accuracy concerns. Under ADA Title II, schools are responsible for effective communication—not the student.',
      },
      {
        id: 'b',
        text: 'Offer to email her your printed slide notes afterward and turn on unedited auto-captions for future homework videos.',
        isBest: false,
        feedback:
          'Printed notes don’t provide equal real-time participation during Q&A and discussions, and unedited auto-captions frequently garble key academic terms. Effective communication means accuracy and equal access in the moment.',
      },
      {
        id: 'c',
        text: 'Coordinate with your school office to provide a qualified ASL interpreter for the event and review/add accurate captions to your posted videos.',
        isBest: true,
        feedback:
          'Spot on! ADA Title II requires public schools to ensure effective communication for parents and community members—not just enrolled students—and extends to digital learning materials like online videos. Accurate captions help lots of learners in your class too!',
      },
      {
        id: 'd',
        text: 'Schedule a separate one-on-one phone or email check-in next week since organizing an interpreter takes extra time before the event.',
        isBest: false,
        feedback:
          'Even if meant warmly, moving a parent to a separate substitute meeting denies her the same Back-to-School Night experience other families receive. Schools should actively work through their district to honor timely accommodation requests.',
      },
    ],
    bigTakeaway:
      'ADA Title II protects families and visitors too—and accurate captions and interpreters make school communication truly shared.',
  },
  {
    id: 'scenario-gt-bilingual',
    number: 5,
    title: 'Spotting High Potential Beyond English Fluency',
    gradeAndSubject: '2nd Grade · Bilingual Math',
    focusArea: 'Texas G/T State Plan',
    relatedMilestoneId: 'texas-gt-1990',
    relatedMilestoneLabel: '1990 Texas G/T milestone',
    situation:
      'Mateo is a 2nd-grade emergent bilingual student in Texas. He rarely raises his hand during English whole-group discussions. Yet during independent math work, he finishes grade-level problems quickly and fills the back of his notebook with clever symmetry puzzles and multi-step number patterns.',
    question: 'What is the best decision to support Mateo’s learning?',
    choices: [
      {
        id: 'a',
        text: 'Refer Mateo for G/T screening using varied, language-fair evidence of his reasoning, and offer deeper pattern challenges immediately.',
        isBest: true,
        feedback:
          'Fantastic choice! Texas G/T rules and the State Plan require districts to look fairly for talent using multiple measures—including non-verbal and home-language strengths—and challenge learners with depth rather than repetition.',
      },
      {
        id: 'b',
        text: 'Assign Mateo extra pages of similar addition practice once he finishes early so he stays focused and builds speed.',
        isBest: false,
        feedback:
          'More of the same work rewards speed with busywork instead of deeper thinking. Gifted learners need open-ended challenge, depth, and complexity—not just a taller stack of worksheets.',
      },
      {
        id: 'c',
        text: 'Wait until Mateo reaches Advanced English proficiency before nominating him for G/T screening so the test feels fairer to him.',
        isBest: false,
        feedback:
          'Waiting for full English fluency has historically kept many bright multilingual students out of G/T services for years. The Texas State Plan pushes districts to recognize high potential across all populations right now—not after English catches up.',
      },
      {
        id: 'd',
        text: 'Pair Mateo with classmates who need math help so he can serve as a peer tutor and build English speaking confidence.',
        isBest: false,
        feedback:
          'Occasional partner talk is great for everyone, but turning advanced students into full-time peer tutors replaces their own chance to learn something new and doesn’t meet G/T service goals.',
      },
    ],
    bigTakeaway:
      'Quietness or developing English never rules out giftedness. Equal access includes making sure high-potential students are noticed and challenged.',
  },
  {
    id: 'scenario-elps-2026',
    number: 6,
    title: 'Planning for a Newcomer Under the Revised ELPS',
    gradeAndSubject: '7th Grade · Social Studies',
    focusArea: '2026 Revised Texas ELPS',
    relatedMilestoneId: 'texas-elps-2026',
    relatedMilestoneLabel: '2026 Texas ELPS milestone',
    situation:
      'Sofia arrived in Texas three weeks ago speaking Arabic. During a unit on ancient trade routes, she listens intently and places illustrated map cards along the correct trade paths—even though she hasn’t spoken aloud in class or written English sentences yet.',
    question: 'Using the revised Texas ELPS framework (Grades 4–12), how should you respond?',
    choices: [
      {
        id: 'a',
        text: 'Encourage Sofia to give a short oral summary to the class right away so she gets comfortable speaking early.',
        isBest: false,
        feedback:
          'Pressuring a brand-new learner to speak in front of peers before she is ready can raise anxiety and shut down risk-taking. The revised ELPS explicitly recognize a Pre-Production stage where listening and visual response come first.',
      },
      {
        id: 'b',
        text: 'Switch Sofia to an elementary-level vocabulary packet instead of the trade-routes unit until she can write full paragraphs.',
        isBest: false,
        feedback:
          'Pulling her out of 7th-grade content strips away the rich context where real academic language grows. Students learn English best inside meaningful, age-appropriate concepts—not isolated packets.',
      },
      {
        id: 'c',
        text: 'Rate her the same broad “Beginning” level across listening, speaking, reading, and writing and wait until spring TELPAS testing to adjust instruction.',
        isBest: false,
        feedback:
          'Language skills rarely grow at the exact same speed—Sofia is already demonstrating stronger listening/comprehension than speaking. Using specific, updated descriptors week by week helps her progress much faster.',
      },
      {
        id: 'd',
        text: 'Recognize her at the Pre-Production stage in Social Studies—affirming her map understanding with visuals while modeling simple labels and low-pressure talk.',
        isBest: true,
        feedback:
          'Yes! Under the revised 19 TAC Chapter 120 Grades 4–12 ELPS, adding the Pre-Production stage and subject-specific Social Studies descriptors helps teachers honor what newcomers understand while scaffolding gentle next steps in academic language.',
      },
    ],
    bigTakeaway:
      'The revised Texas ELPS honor the quiet early stage of language growth—pairing patience with rich, grade-level ideas.',
  },
];
