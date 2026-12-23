export const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "writing", label: "Writing" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/andimrob", icon: "github" },
  {
    name: "Bluesky",
    href: "https://bsky.app/profile/robertblakey.com",
    icon: "bluesky",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/robblakey/",
    icon: "linkedin",
  },
] as const;

export const ABOUT = {
  lead: "I'm a passionate software developer who loves building clean, efficient, and user-friendly applications. With a strong foundation in modern web technologies, I enjoy turning complex problems into simple, elegant solutions.",
  body: "When I'm not writing code, you can find me exploring new technologies, contributing to open-source projects, and continuously learning to stay ahead in the ever-evolving tech landscape.",
};

interface Role {
  title: string;
  years: string;
}

interface Job {
  company: string;
  years: string;
  roles: Role[];
  summary?: string;
  tech: string;
}

export const JOBS: Job[] = [
  {
    company: "Betterment",
    years: "2018 to now",
    roles: [
      { title: "Staff Software Engineer", years: "2025 to now" },
      { title: "Senior Software Engineer", years: "2023 to 2025" },
      { title: "Engineering Manager", years: "2021 to 2023" },
      { title: "Software Engineer", years: "2018 to 2021" },
    ],
    tech: "React, TypeScript, Ruby on Rails, PostgreSQL, AWS",
  },
  {
    company: "Upright (Fund That Flip)",
    years: "2015 to 2018",
    roles: [{ title: "Software Engineer", years: "2015 to 2018" }],
    summary:
      "Founding engineer on the tech team for a technology-enabled investment platform for single family residential real estate. Built out from an MVP with custom UI components, database design, internal tools and vendor integrations.",
    tech: "Ruby on Rails, React, PostgreSQL, REST APIs, AWS, Heroku, CI/CD",
  },
  {
    company: "JPMorgan Chase",
    years: "2010 to 2013",
    roles: [{ title: "Enterprise Site Engineer", years: "2010 to 2013" }],
    summary:
      "Data center engineering supporting 3 sites: servers, networking and other equipment, installed, configured and maintained in a 24/7 on-call capacity.",
    tech: "Networking, Linux",
  },
];

export const SKILLS = [
  { area: "Frontend", items: "React, TypeScript, HTML/CSS, Vite" },
  {
    area: "Backend",
    items: "Ruby, Rails, Go, Node.js, PostgreSQL, REST APIs, GraphQL",
  },
  { area: "Tools and DevOps", items: "Git, Bash, Linux, Docker, CI/CD, AWS" },
  {
    area: "Practices",
    items: "Agile, TDD, A/B testing, code review, documentation",
  },
];

export const SAMPLE_PROJECTS = [
  {
    title: "Project two",
    summary:
      "A full-stack application showcasing modern development practices.",
  },
  {
    title: "Project three",
    summary: "An open-source CLI tool that improves developer workflows.",
  },
];

export const SAMPLE_POSTS = [
  {
    title: "How the X-ray lens works",
    summary:
      "Press X anywhere on this site and you can see the code it's made of.",
  },
  {
    title: "Test-Driven Development in Practice",
    summary:
      "What adopting TDD across several projects changes about writing software.",
  },
  {
    title: "From Ruby to Go",
    summary: "The trade-offs of rewriting performance-critical services.",
  },
];
