import type {
  AboutSection,
  AchievementMetric,
  CaseStudy,
  ContactItem,
  CvLink,
  EducationItem,
  ExperienceItem,
  LifeOrigin,
  SkillNote,
  StackGroup
} from "@/types/site";

export const cvLinks: CvLink[] = [];

export const aboutIntroParagraph =
  "I started out designing bus interiors and now work on how large organizations turn strategy into results. I bring engineering discipline and systems thinking to leadership teams that need focus, transparency and clear decisions.";

export const aboutParagraphs: AboutSection[] = [
  {
    title: "Key achievements",
    items: [
      "Designed and introduced a corporate OKR framework for senior leadership, 12 group managers and more than 40 unit managers. OKR completion rose from 50% to 80%.",
      "Turned a voluntary local initiative into a globally recognized project-to-product program in an IT organization of more than 12,000 people.",
      "Set up leadership routines, governance and data-driven follow-up for senior management across a 400-person organization.",
      "Secured €262,500 in Horizon 2020 funding for the first successfully funded EU initiative of Mercedes-Benz Türk Bus Development."
    ]
  },
  {
    title: "How I work",
    items: [
      "I like to work, to learn new subjects and to look for solutions, with my own team and with people from other departments.",
      "I treat every job I take on as if I were its mini-CEO.",
      "I turn unclear transformation topics into systems that teams can actually run.",
      "I connect strategy with outcomes that can be measured."
    ]
  },
  {
    title: "Outside work",
    items: [
      "Freediving: PADI 1* Freediver.",
      "Scuba diving: CMAS 1* Open Water Diver.",
      "Photography: solo exhibition \"Cevizlik Town from My Eyes\".",
      "Scrabble in English: İzmir regional championship.",
      "Short documentary: \"When it was mulberry tree\"."
    ]
  }
];

export const achievementMetrics: AchievementMetric[] = [
  { value: "14+", label: "Years in automotive engineering and global IT." },
  { value: "80%", label: "OKR completion, up from 50%, after introducing a corporate framework." },
  { value: "12,000+", label: "People in the IT organization where the transformation program grew." },
  { value: "€500K", label: "Approximate additional local value the transformation team contributed to." },
  { value: "€262,500", label: "Horizon 2020 grant secured for a €5.7M EU project." }
];

export const stackGroups: StackGroup[] = [
  {
    title: "Strategy",
    items: [
      { name: "Strategy Execution" },
      { name: "OKR Implementation" },
      { name: "Strategic Governance" },
      { name: "Executive Reporting" },
      { name: "Leadership Cadence" }
    ]
  },
  {
    title: "Transformation",
    items: [
      { name: "Organizational Transformation" },
      { name: "Operating Model Design" },
      { name: "IT-Business Alignment" },
      { name: "Stakeholder Management" },
      { name: "Lean Agile and SAFe" }
    ]
  },
  {
    title: "Tools",
    items: [
      { name: "Power BI" },
      { name: "SQL" },
      { name: "Python" },
      { name: "SAP" },
      { name: "Siemens NX" },
      { name: "CATIA V5" }
    ]
  },
  {
    title: "Languages",
    items: [{ name: "Turkish (native)" }, { name: "English (C1)" }, { name: "German (B2)" }]
  }
];

export const skillNotes: SkillNote[] = [
  {
    skill: "OKR Implementation",
    sentence: "I introduced a corporate OKR framework for 12 group managers and more than 40 unit managers. Completion rose from 50% to 80%."
  },
  {
    skill: "Strategic Governance",
    sentence: "I set up governance routines for Mercedes-Benz Tech Türkiye that made follow-up structured and decisions faster."
  },
  {
    skill: "Executive Reporting",
    sentence: "I prepared Board of Management presentations that turn complex operational data into priorities, risks and insights."
  },
  {
    skill: "Organizational Transformation",
    sentence: "I grew a voluntary local initiative into a program recognized across a global IT organization."
  },
  {
    skill: "Operating Model Design",
    sentence: "I developed the Product Readiness Assessment, which helps teams decide whether to run work as a project or a product."
  },
  {
    skill: "Stakeholder Management",
    sentence: "I worked with global transformation leaders and external partners, including Deloitte Germany."
  },
  {
    skill: "Power BI",
    sentence: "I built reporting on workforce allocation, external resources, turnover and capacity planning."
  }
];

export const lifeOrigins: LifeOrigin[] = [
  {
    figure: "İTÜ",
    title: "Mechanical engineer",
    subtitle: "Istanbul Technical University",
    period: "2006 - 2011",
    highlights: [
      "BSc in Mechanical Engineering.",
      "Erasmus semester at Hochschule Bremen in Germany.",
      "Graduation thesis on the design, analysis and optimization of a shell and tube heat exchanger."
    ],
    stage: "Education"
  }
];

const ISTANBUL = "Istanbul, Turkey";
const MERCEDES_BENZ = "Mercedes-Benz Otomotiv Ticaret ve Hizmetler A.Ş.";
const MB_TECHNOLOGY = "Mercedes-Benz Technology Mühendislik ve Danışmanlık Ltd. Şti.";

export const experienceItems: ExperienceItem[] = [
  {
    company: MERCEDES_BENZ,
    role: "Strategy Manager (IT)",
    period: "Apr 2023 - Present",
    location: ISTANBUL,
    summary: "Corporate OKR framework, leadership governance and executive reporting for Mercedes-Benz Tech Türkiye.",
    highlights: [
      "Designed and introduced a corporate OKR framework across senior leadership, 12 group managers and more than 40 unit managers, raising completion from 50% to 80%.",
      "Set up governance routines and leadership cadences for Mercedes-Benz Tech Türkiye, with structured follow-up that sped up strategic decisions.",
      "Prepared Board of Management presentations that turn complex operational data into clear priorities, risks and insights.",
      "Built Power BI reporting on workforce allocation, external resources, turnover, project transitions and capacity planning."
    ],
    keywords: ["OKR", "Governance", "Board reporting", "Power BI"],
    stage: "Strategy"
  },
  {
    company: MERCEDES_BENZ,
    role: "Lean Agile Center of Excellence Manager (IT)",
    period: "Apr 2022 - Apr 2023",
    location: ISTANBUL,
    summary: "Started and scaled a project-to-product transformation in a global IT organization of more than 12,000 people.",
    highlights: [
      "Started and scaled a transformation initiative in a global IT organization of more than 12,000 people.",
      "Built and led a team of 7, contributing to about €500K in additional local value.",
      "Developed the Product Readiness Assessment to help teams decide whether to manage work as a project or a product.",
      "Ran workshops that helped leaders in several IT units adopt Agile and product-oriented ways of working.",
      "Worked with global transformation leaders and external consultants, including Deloitte Germany."
    ],
    keywords: ["Project to product", "Lean Agile", "Team of 7", "Workshops"],
    stage: "Transformation"
  },
  {
    company: MERCEDES_BENZ,
    role: "SRM Expert Process Manager (IT)",
    period: "Jun 2018 - Apr 2022",
    location: ISTANBUL,
    summary: "Modernized global processes for product data and part number management across Daimler AG plants.",
    highlights: [
      "Modernized global processes for product data and part numbers across Daimler AG plants, with more standard workflows in R&D, purchasing, production and after-sales.",
      "Coordinated complex system releases with suppliers, IT units and engineering teams.",
      "Managed requirements and priorities for enterprise product data systems across international teams."
    ],
    keywords: ["Product data", "Part numbers", "Releases", "Global processes"],
    stage: "Process management"
  },
  {
    company: MERCEDES_BENZ,
    role: "Project Engineer, Bus Development Interior Trim",
    period: "Jul 2016 - Jun 2018",
    location: ISTANBUL,
    summary: "Concept development and cost optimization for bus interior trim systems.",
    highlights: [
      "Led concept development and cost optimization for bus interior trim, balancing feasibility, manufacturing limits and quality.",
      "Coordinated design, production, purchasing and quality teams from concept to series production."
    ],
    keywords: ["Bus development", "Concepts", "Cost optimization"],
    stage: "Product development"
  },
  {
    company: MB_TECHNOLOGY,
    role: "Deputy Chief Engineer and Team Leader",
    period: "May 2013 - Jul 2016",
    location: ISTANBUL,
    summary: "Led delivery and capacity planning for up to 30 engineers in bus development.",
    highlights: [
      "Led engineering delivery and capacity planning for up to 30 engineers across bus development teams.",
      "Balanced workloads, tracked milestones and reported to senior leadership."
    ],
    keywords: ["Up to 30 engineers", "Capacity planning", "Delivery"],
    stage: "Leadership"
  },
  {
    company: MB_TECHNOLOGY,
    role: "Project Engineer",
    period: "Oct 2011 - Apr 2013",
    location: ISTANBUL,
    summary: "Interior systems engineering for plants in Germany and Turkey.",
    highlights: [
      "Managed the engineering lifecycle of bus interior systems across plants in Germany and Turkey.",
      "Coordinated customer-specific requirements with R&D, production, quality and sales."
    ],
    keywords: ["Interior systems", "Germany and Turkey", "Customer requirements"],
    stage: "Engineering"
  }
];

export const selectedProjects: CaseStudy[] = [
  {
    title: "Corporate OKR framework",
    client: "Mercedes-Benz Tech Türkiye",
    problem: "Only half of the OKRs were being completed.",
    contribution:
      "Designed and introduced one framework for senior leadership, 12 group managers and more than 40 unit managers, with fixed leadership routines and follow-up.",
    result: "OKR completion rose from 50% to 80% over several cycles."
  },
  {
    title: "Project to product",
    client: "Mercedes-Benz global IT",
    problem: "Teams needed a way to tell whether their work should run as a project or as a product.",
    contribution:
      "Started a voluntary local initiative, built a team of 7 in Türkiye and developed the Product Readiness Assessment.",
    result:
      "The initiative became a globally recognized program in an organization of more than 12,000 people and contributed to about €500K in additional local value."
  },
  {
    title: "Horizon 2020",
    client: "Mercedes-Benz Türk Bus Development",
    problem: "Multi-layer plastic structures have to be separated before they can be recycled.",
    contribution: "Led the research and the application for European Union funding.",
    result:
      "€262,500 in non-refundable funding within a €5.7M project, the first successfully funded EU initiative of the bus development unit."
  }
];

export const educationItems: EducationItem[] = [
  {
    degree: "PhD candidate, Mechanical Engineering",
    school: "Istanbul University",
    period: "2016 - 2021",
    detail: "Completed the coursework and passed the qualifying examination. Research on technical innovation and sustainable engineering."
  },
  {
    degree: "MSc, Mechanical Engineering",
    school: "Istanbul Technical University",
    period: "2012 - 2015",
    detail: "Thesis: design and analysis of textile air ducts in city buses."
  },
  {
    degree: "BSc, Mechanical Engineering",
    school: "Istanbul Technical University",
    period: "2006 - 2011",
    detail: "Thesis: design, analysis and optimization of a shell and tube heat exchanger."
  },
  {
    degree: "Erasmus exchange, Mechanical Engineering",
    school: "Hochschule Bremen, Germany",
    period: "2009 - 2010",
    detail: "Exchange program during the bachelor's degree."
  }
];

export const certificates: string[] = [
  "Leading SAFe® Agilist",
  "Professional Scrum Product Owner I (PSPO I)",
  "ICP-ACC Agile Coaching",
  "ICP-ATF Agile Team Facilitation",
  "CBAP",
  "ITIL 4 Managing Professional",
  "ITIL 4 Foundation",
  "SQL for Data Analysis",
  "Python for Data Science"
];

export const patentText =
  "Modular mounting mechanism for display installation in public transport vehicles. Mercedes-Benz Türk A.Ş., 2021.";

export const heroValueProposition =
  "I help large organizations turn strategy into measurable results, with OKRs, clear governance and an engineer's way of thinking.";

export const heroSummary =
  "Akın Özkan is a strategy execution and transformation manager in Istanbul with more than 14 years of experience. A mechanical engineer by training, he moved from bus development at Mercedes-Benz into global IT processes, Lean Agile transformation and corporate strategy.";

export const skillsIntroParagraph =
  "Strategy and transformation skills built on an engineering background.";

export const projectsIntroParagraph =
  "Three initiatives that changed how an organization works, or what it was able to fund.";

export const faqItems = [
  {
    question: "What does Akın Özkan do?",
    answer:
      "Akın Özkan is a strategy execution and transformation manager. He works on OKR frameworks, leadership governance and organizational transformation at Mercedes-Benz in Istanbul, after starting as a bus development engineer."
  },
  {
    question: "Where is Akın Özkan based?",
    answer: "He is based in Istanbul, Turkey."
  },
  {
    question: "Which languages does Akın Özkan speak?",
    answer: "Turkish (native), English (C1) and German (B2)."
  },
  {
    question: "What did Akın Özkan study?",
    answer:
      "He holds a BSc and an MSc in Mechanical Engineering from Istanbul Technical University. He also completed the coursework and qualifying examination of a PhD in Mechanical Engineering at Istanbul University."
  },
  {
    question: "How can I contact Akın Özkan?",
    answer: "By email or on LinkedIn. Both links are in the contact section on the homepage."
  }
] as const;

export const contactItems: ContactItem[] = [
  { label: "LinkedIn", value: "linkedin.com/in/akinozkn", href: "https://www.linkedin.com/in/akinozkn/" },
  { label: "Email", value: "akin_ozkn@hotmail.com", href: "mailto:akin_ozkn@hotmail.com" },
  { label: "Location", value: ISTANBUL, href: "https://maps.google.com/?q=Istanbul,Turkey" }
];

export const contactEmail = "akin_ozkn@hotmail.com";
export const linkedInUrl = "https://www.linkedin.com/in/akinozkn/";
