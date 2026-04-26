import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "taskhub-backend-nestjs",
    title: "TaskHub Backend (NestJS)",
    period: {
      start: "10.2025", // sesuaikan
    },
    link: "https://github.com/taskhub-xixi/th-backend-nestjs",
    skills: [
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "JWT Auth",
      "RBAC",
      "REST API",
      "Testing",
      "Swagger/OpenAPI",
    ],
    description: `Backend for job marketplace platform connecting task posters with taskers.
- Modular MVC architecture with clear separation of concerns for scalability
- Security-first: HttpOnly cookies, CSRF protection, parameterized queries, bcrypt hashing
- Migration path documented: Express.js → NestJS + TypeScript with trade-off analysis
- API documentation via Swagger; test coverage with Jest/Supertest

🎯 Goal: Practice building production-ready backend with real-world constraints 
(auth, payments, chat, ratings) while maintaining code quality.`,
    logo: "https://github.com/taskhub-xixi.png", // ganti dengan logo project
    isExpanded: true,
  },
  {
    id: "bonohono",
    title: "BonoHono",
    period: {
      start: "01.2026",
    },
    link: "https://github.com/saken78/bonohono",
    skills: [
      "TypeScript",
      "Hono",
      "Bun",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "Testing",
    ],
    description: `Modern backend experiment with Hono + Bun + Prisma stack.
- Authentication module with refresh token rotation and secure cookie handling
- Separation of auth logic from business services for better testability
- Structured logging, error middleware, and 12-factor config management
- Integration tests for critical auth flows

🎯 Goal: Explore performance & DX trade-offs of modern JS runtimes 
while building a reusable backend template.`,
    logo: "https://github.com/saken78.png",
  },
  {
    id: "ambxst-power-module",
    title: "Ambxst: Power Management Module",
    period: {
      start: "02.2026",
    },
    link: "https://github.com/Axenide/Ambxst/pull/60",
    skills: [
      "Open Source",
      "QML",
      "Quickshell",
      "Linux",
      "D-Bus",
      "Bash",
      "Cross-distro",
    ],
    description: `Power management component for Ambxst desktop shell (1k+ stars).
- Implemented fallback mechanism: powerprofilesctl → tlp → graceful degradation
- Analyzed API differences (D-Bus vs CLI) to design unified abstraction layer
- Tested compatibility across Arch, Fedora, NixOS to ensure no regression
- Fixed race condition in async state updates (PR #89 under review)

🏆 Impact: Enabled out-of-the-box power management for users across major Linux distros.`,
    logo: "https://github.com/Axenide.png",
  },
  {
    id: "zen-start",
    title: "Zen-Start",
    period: {
      start: "2025", // sesuaikan
    },
    link: "https://github.com/saken78/Zen-Start",
    skills: ["React", "TypeScript", "Frontend", "Minimalist Design", "UX"],
    description: `Minimalist startpage focused on speed and focus.
- Clean UI with keyboard navigation and customizable shortcuts
- Lightweight: no external dependencies, sub-100KB bundle
- Responsive design for desktop/mobile

🎯 Goal: Practice frontend architecture and design sense 
while building a tool I use daily.`,
    logo: "https://github.com/saken78.png",
  },
  {
    id: "actix-learning",
    title: "Actix-web Learning Project",
    period: {
      start: "2025",
    },
    link: "https://github.com/saken78/actix_",
    skills: [
      "Rust",
      "Actix-web",
      "Systems Programming",
      "Memory Safety",
      "Learning",
    ],
    description: `Learning project to explore Rust and systems programming.
- Built simple REST API with Actix-web to practice ownership, borrowing, async/await
- Compared Rust's performance & safety guarantees with Node.js/TypeScript experience
- Documented learnings about compile-time guarantees and runtime behavior

🎓 Status: Educational / Proof of Concept — not production-ready.`,
    logo: "https://www.rust-lang.org/static/images/rust-logo-blk.svg",
  },
  // 🔹 Project belajar yang di-archive: bisa dimasukkan sebagai "Learning Archive"
  {
    id: "java-learning-archive",
    title: "Java Learning Archive",
    period: {
      start: "2024",
      end: "2025",
    },
    link: "https://github.com/saken78/Java-Sources",
    skills: ["Java", "OOP", "Data Structures", "Algorithms", "Learning"],
    description: `Collection of Java exercises to build foundational understanding.
- Small projects: color conversion, film search engine, basic CRUD
- Focus: OOP principles, exception handling, collection frameworks
- Archived to keep main profile focused on production-ready work

📚 Purpose: Document my journey from syntax → problem-solving → system design.`,
    logo: "https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg",
  },
]
