export const BRAND = {
  name: "CareerPilot",
  tagline: "Your AI-powered path from resume to career.",
};

export const user = {
  name: "Ramadevi Gaddam",
  email: "ramadevi@careerpilot.app",
  targetRole: "Java Full Stack Developer",
  experienceLevel: "Fresher (0–1 years)",
  education: "B.Tech, Computer Science — 2026",
  goal: "Land a full stack developer role at a product company",
  location: "Hyderabad, India",
  linkedin: "linkedin.com/in/ramadevi-gaddam",
  github: "github.com/ramadevi-g",
};

export const scores = {
  resume: 86,
  jobMatch: 91,
  readiness: 78,
  applications: 12,
  missingSkills: 4,
};

export const readinessBreakdown = [
  { label: "Resume Quality", value: 86 },
  { label: "Technical Skills", value: 72 },
  { label: "Projects", value: 80 },
  { label: "Certifications", value: 65 },
  { label: "Job Compatibility", value: 88 },
];

export const resumeCategories = [
  { label: "Content Quality", value: 84 },
  { label: "Skills", value: 78 },
  { label: "Projects", value: 88 },
  { label: "Education", value: 95 },
  { label: "Certifications", value: 62 },
  { label: "Formatting", value: 90 },
  { label: "Completeness", value: 81 },
];

export const aiSuggestions = [
  "Add measurable achievements to your project descriptions.",
  "Add relevant certifications such as AWS Cloud Practitioner.",
  "Improve your technical skills section with framework versions.",
  "Include your GitHub and LinkedIn links in the header.",
  "Add keywords related to your target job description.",
];

export const improvementChecklist = [
  { label: "Contact details complete", done: true },
  { label: "Career objective tailored to target role", done: true },
  { label: "At least 3 projects with impact metrics", done: false },
  { label: "Technical skills grouped by category", done: true },
  { label: "One cloud or DevOps certification", done: false },
  { label: "Single-page, ATS-friendly formatting", done: true },
];

export const matchedSkills = ["Java", "Spring Boot", "React", "SQL", "Git"];
export const missingSkills = ["Docker", "AWS", "Kubernetes"];

export const jobMatchBreakdown = [
  { label: "Skills Match", value: 89 },
  { label: "Experience Match", value: 82 },
  { label: "Education Match", value: 95 },
  { label: "Overall Compatibility", value: 91 },
];

export const currentSkills = ["Java", "HTML", "CSS", "JavaScript", "SQL", "React"];

export const targetRoles = [
  "Java Full Stack Developer",
  "Data Scientist",
  "Data Analyst",
  "Software Engineer",
  "Full Stack Developer",
  "AI/ML Engineer",
];

export const roleRequirements: Record<string, string[]> = {
  "Java Full Stack Developer": ["Java", "Spring Boot", "React", "REST API", "MySQL", "Docker", "AWS"],
  "Data Scientist": ["Python", "Pandas", "Machine Learning", "SQL", "Statistics", "TensorFlow"],
  "Data Analyst": ["SQL", "Excel", "Power BI", "Python", "Statistics", "Data Visualization"],
  "Software Engineer": ["Java", "Data Structures", "Algorithms", "Git", "REST API", "System Design"],
  "Full Stack Developer": ["JavaScript", "React", "Node.js", "MongoDB", "REST API", "Docker"],
  "AI/ML Engineer": ["Python", "TensorFlow", "Deep Learning", "MLOps", "SQL", "Docker"],
};

export type GapPriority = "High" | "Medium" | "Low";
export type GapStatus = "Missing" | "Beginner" | "Intermediate";

export const skillGaps: { skill: string; status: GapStatus; priority: GapPriority; note: string }[] = [
  { skill: "Spring Boot", status: "Missing", priority: "High", note: "Core backend framework for every Java full stack role." },
  { skill: "Docker", status: "Beginner", priority: "Medium", note: "Containerise your projects and mention it on your resume." },
  { skill: "AWS", status: "Missing", priority: "Medium", note: "Start with EC2, S3 and the Cloud Practitioner certification." },
  { skill: "REST API", status: "Intermediate", priority: "Low", note: "Add one documented API project to strengthen this." },
];

export const recommendedImprovements = [
  "Learn Spring Boot and rebuild one project with it",
  "Add 2 more projects with measurable outcomes",
  "Improve resume achievements with numbers",
  "Complete an AWS certification",
  "Practice technical interviews weekly",
];

export type AppStatus = "Applied" | "Shortlisted" | "Interview" | "Selected" | "Rejected";

export type Application = {
  id: string;
  company: string;
  title: string;
  location: string;
  date: string;
  url: string;
  notes: string;
  status: AppStatus;
};

export const applications: Application[] = [
  { id: "a1", company: "Google", title: "Software Engineer", location: "Bengaluru", date: "12 Sep", url: "https://careers.google.com", notes: "Round 2 scheduled with the platform team.", status: "Interview" },
  { id: "a2", company: "Microsoft", title: "Data Analyst", location: "Hyderabad", date: "10 Sep", url: "https://careers.microsoft.com", notes: "Recruiter asked for a portfolio link.", status: "Shortlisted" },
  { id: "a3", company: "Infosys", title: "Java Developer", location: "Pune", date: "08 Sep", url: "https://infosys.com/careers", notes: "Applied through campus drive.", status: "Applied" },
  { id: "a4", company: "Zoho", title: "Full Stack Developer", location: "Chennai", date: "06 Sep", url: "https://zoho.com/careers", notes: "Take-home assignment submitted.", status: "Interview" },
  { id: "a5", company: "TCS Digital", title: "Systems Engineer", location: "Hyderabad", date: "02 Sep", url: "https://tcs.com/careers", notes: "Offer letter received, reviewing terms.", status: "Selected" },
  { id: "a6", company: "Freshworks", title: "Associate Engineer", location: "Chennai", date: "28 Aug", url: "https://freshworks.com/company/careers", notes: "Did not clear the aptitude round.", status: "Rejected" },
  { id: "a7", company: "Accenture", title: "Application Developer", location: "Bengaluru", date: "26 Aug", url: "https://accenture.com/careers", notes: "Waiting for recruiter response.", status: "Applied" },
];

export const statusOrder: AppStatus[] = ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"];

export const recommendedJobs = [
  { title: "Java Full Stack Developer", company: "Zoho", location: "Chennai (Hybrid)", match: 92, skills: ["Java", "Spring Boot", "React", "SQL"] },
  { title: "Backend Engineer (Java)", company: "PhonePe", location: "Bengaluru", match: 88, skills: ["Java", "Spring Boot", "MySQL", "REST API"] },
  { title: "Software Engineer I", company: "Infosys", location: "Pune", match: 84, skills: ["Java", "Data Structures", "Git", "SQL"] },
  { title: "Frontend Engineer", company: "Razorpay", location: "Bengaluru (Remote)", match: 80, skills: ["React", "JavaScript", "CSS", "REST API"] },
  { title: "Graduate Engineer Trainee", company: "Wipro", location: "Hyderabad", match: 77, skills: ["Java", "SQL", "HTML", "CSS"] },
  { title: "Cloud Support Associate", company: "AWS", location: "Hyderabad", match: 71, skills: ["Linux", "AWS", "Networking", "SQL"] },
];

export const resumeDraft = {
  fullName: user.name,
  email: user.email,
  phone: "+91 98765 43210",
  location: user.location,
  linkedin: user.linkedin,
  github: user.github,
  objective:
    "Final-year Computer Science student seeking a Java Full Stack Developer role where I can apply my experience building REST APIs with Spring Boot and responsive React interfaces.",
  education: [
    { degree: "B.Tech, Computer Science & Engineering", school: "JNTU Hyderabad", year: "2022 – 2026", score: "CGPA 8.7 / 10" },
    { degree: "Intermediate (MPC)", school: "Narayana Junior College", year: "2020 – 2022", score: "96.4%" },
  ],
  skills: ["Java", "JavaScript", "React", "SQL", "HTML", "CSS", "Git", "Spring (basics)"],
  projects: [
    { name: "CareerPilot Resume Analyzer", stack: "React, Node, Python", detail: "Scored 500+ sample resumes and returned section-level feedback with 86% agreement against manual review." },
    { name: "Campus Placement Portal", stack: "Java, MySQL, JSP", detail: "Managed 1,200 student profiles and reduced shortlisting time for placement staff by 40%." },
  ],
  certifications: [
    { name: "Oracle Certified Java Foundations", issuer: "Oracle", year: "2025" },
    { name: "Responsive Web Design", issuer: "freeCodeCamp", year: "2024" },
  ],
  achievements: [
    "Winner, Smart India Hackathon internal round 2025",
    "Top 5% in college coding contest (450+ participants)",
    "Solved 400+ DSA problems across LeetCode and HackerRank",
  ],
};
