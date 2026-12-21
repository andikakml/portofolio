// Everything shown on the About page (below the scrolling intro paragraph) lives in this file.
// Replace every [bracketed] placeholder with your own information; delete a section by emptying its array.
// To show the "Download CV" button: put your PDF in /public (e.g. /public/andika-cv.pdf) and set cvUrl to "/andika-cv.pdf".

export const ABOUT = {
  name: "Andika",
  role: "Full Stack Developer",
  summary: "I design and build web products end to end: interfaces that feel considered, APIs that stay out of the way, and infrastructure that lets teams ship calmly.",
  cvUrl: "",

  // "At a glance" facts
  facts: [
    { label: "Based in", value: "[City, Country]" },
    { label: "Works", value: "Remote · Worldwide" },
    { label: "Focus", value: "Full-stack · Cloud · Creative web" },
    { label: "Languages", value: "[Bahasa Indonesia, English]" },
  ],

  // My story (2–3 short paragraphs read best)
  story: [
    "I work across the whole stack, from the pixels people touch to the services that keep them running. I care about the details users only notice when they are missing: spacing, loading states, clear error messages, fast responses.",
    "[Your story: how you got into programming, what you built first, and what you are most proud of so far.]",
  ],

  // What I do
  services: [
    { title: "Frontend development", text: "Fast, accessible interfaces in React and TypeScript, with motion that supports the product instead of decorating it." },
    { title: "Backend & APIs", text: "Clean, documented APIs and data models that are easy to extend and hard to break." },
    { title: "Cloud & infrastructure", text: "Deployments, CI/CD and monitoring so releases are boring in the best way." },
    { title: "Creative web experiences", text: "Interactive, animated pieces like this portfolio, where the small details are part of the story." },
  ],

  // Skills & tools
  skills: [
    { group: "Frontend", items: ["React", "TypeScript", "JavaScript", "HTML & CSS", "GSAP", "Responsive design"] },
    { group: "Backend", items: ["Node.js", "REST APIs", "[Database, e.g. PostgreSQL]", "Authentication"] },
    { group: "Cloud & DevOps", items: ["[Cloud provider]", "Docker", "CI/CD", "Linux"] },
    { group: "Tools", items: ["Git & GitHub", "Figma", "Postman", "VS Code"] },
  ],

  // Experience, newest first
  experience: [
    { period: "[Year] – Present", role: "[Job title]", org: "[Company / Studio]", points: ["[What you built or improved. Add a result or a number if you have one.]", "[A second highlight.]"] },
    { period: "[Year] – [Year]", role: "[Job title]", org: "[Company / Studio]", points: ["[Highlight.]"] },
    { period: "[Year]", role: "[Freelance / Internship / Project]", org: "[Client or organization]", points: ["[Highlight.]"] },
  ],

  // Education and certificates
  education: [
    { period: "[Year] – [Year]", title: "[Degree / Program]", org: "[University / School]" },
  ],
  certificates: ["[Certificate or course name]", "[Certificate or course name]"],

  // How I work
  principles: [
    { title: "Ship small, ship often", text: "Small releases get feedback sooner and break less." },
    { title: "Make it work, then make it feel right", text: "Correct first, then polished: the last 10% is what people remember." },
    { title: "Write code the next person can read", text: "Clear names and simple structure beat clever tricks." },
    { title: "Measure before optimizing", text: "Performance work should follow data, not hunches." },
  ],

  // Outside of code
  beyond: ["[Hobby]", "[Music / games / sport]", "[Something you are learning]"],
};
