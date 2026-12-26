export type Role = {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
  techStack: string[];
};

export type Education = {
  id: string;
  qualification: string;
  school: string;
  period: string;
  detail: string;
};

export const roles: Role[] = [
  {
    id: "gitn-business-solution-protege",
    role: "Business Solution Protege",
    company: "GITN Sdn Berhad",
    period: "Oct 2023 — Sept 2024",
    summary: "Supported senior business solution leads through the full client engagement cycle, from requirements to vendor delivery.",
    highlights: [
      "Worked with clients to pin down objectives, expectations, and detailed project requirements before work was scoped",
      "Coordinated external vendors and reviewed Scope of Work documents so technical and business specifications were agreed by every stakeholder",
      "Ran check-and-balance reviews of vendor quotations for cost-effectiveness, compliance, and value for money on enterprise and government engagements",
    ],
    techStack: [],
  },
  {
    id: "uitm-it-intern",
    role: "IT Intern",
    company: "MARA University of Technology (UiTM)",
    period: "Mar 2023 — Jun 2023",
    summary: "Led a paper-to-digital migration for the client's document handling, from process analysis through to a working web system.",
    highlights: [
      "Analysed the client's existing document handling procedures to find where time and records were being lost",
      "Led the transition from paper-based filing to a web-based document management platform for storage, retrieval, and sharing",
      "Cut administrative handling time and reduced the risk of lost or duplicated records",
    ],
    techStack: ["PHP", "Laravel", "SQL"],
  },
  {
    id: "koperasi-polis-it-intern",
    role: "IT Intern",
    company: "Koperasi Polis Diraja Malaysia Berhad",
    period: "Aug 2020 — Sept 2020",
    summary: "Analysed and modernised the organisation's daily workflow as part of a small intern team.",
    highlights: [
      "Assessed existing workflow processes to identify inefficiencies and propose practical improvements",
      "Implemented updated digital solutions that improved day-to-day productivity and operational effectiveness",
    ],
    techStack: [],
  },
];

export const education: Education[] = [
  {
    id: "uitm-bachelor-cs",
    qualification: "Bachelor of Computer Science (Hons.), Netcentric Computing",
    school: "MARA University of Technology (UiTM) Jasin",
    period: "CGPA 3.43",
    detail: "Final year project: a Laravel application that aggregates ratings and reviews from IMDb, Rotten Tomatoes, and Letterboxd into one comparison platform.",
  },
  {
    id: "uitm-diploma-cs",
    qualification: "Diploma in Computer Science",
    school: "MARA University of Technology (UiTM) Jasin",
    period: "CGPA 3.46",
    detail: "Built a library booking system in Visual Basic and Microsoft Access covering reservations, borrowing history, and inventory control.",
  },
];

export const skills = [
  "PHP", "Laravel", "JavaScript", "Vue.js", "Nuxt.js", "MySQL", "HTML & CSS",
  "Next.js", "React", "TypeScript", "PostgreSQL", "Tailwind CSS", "shadcn/ui",
  "XAMPP", "Visual Studio Code", "Git", "Hermes Agent",
];
