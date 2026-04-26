import {
  CodeXmlIcon,
  GitBranchIcon,
  GraduationCapIcon,
  TerminalIcon,
} from "lucide-react"

import type { Experience } from "../types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "opensource-ambxst",
    companyName: "Ambxst (Open Source)",
    companyLogo: "https://github.com/Axenide.png",
    companyWebsite: "https://github.com/Axenide/Ambxst",
    positions: [
      {
        id: "1",
        title: "Open Source Contributor — QML/Quickshell",
        employmentPeriod: {
          start: "02.2026",
        },
        employmentType: "Volunteer",
        icon: <GitBranchIcon />,
        description: `- Contributed power management module with multi-backend support (powerprofilesctl/tlp), 
  improving cross-distro compatibility for 1k+ users of the Ambxst desktop shell.
- Implemented fallback mechanism: detect available power tool → execute → graceful degradation 
  if neither is present, ensuring reliability across Arch, Fedora, and NixOS.
- Fixed critical path resolution bug (getcwd errors) affecting application stability 
  when launched via systemd, autostart, or terminal with different working directories.
- Currently working on race condition fixes for async state management in QML event loop 
  (PR #89 under review) — handling concurrent D-Bus signals and UI updates.
- Collaborated via GitHub PR workflow: wrote clear descriptions, responded to maintainer feedback, 
  and followed project coding standards for QML/Quickshell.`,
        skills: [
          "QML",
          "Quickshell",
          "Linux System Integration",
          "D-Bus",
          "Bash",
          "Git/GitHub",
          "Cross-distro Compatibility",
          "Async Programming",
          "Open Source Collaboration",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "personal-taskhub",
    companyName: "TaskHub (Personal Project)",
    companyLogo: "https://github.com/taskhub-xixi.png",
    companyWebsite: "https://github.com/taskhub-xixi",
    positions: [
      {
        id: "1",
        title: "Nestjs — Backend Architecture",
        employmentPeriod: {
          start: "03.2026",
        },
        employmentType: "Personal Project",
        icon: <CodeXmlIcon />,
        description: `- Designed and built backend for job marketplace platform connecting task posters with taskers, 
  focusing on scalability, security, and developer experience.
- Implemented authentication system with HttpOnly cookies, CSRF protection, role-based access control (RBAC), 
  and bcrypt password hashing — following OWASP security guidelines.
- Built modular architecture (MVC pattern) with clear separation: controllers/, services/, models/, middlewares/ 
  to enable team scalability and maintainability.
- Migrated codebase from Express.js → NestJS + TypeScript to leverage dependency injection, 
  type safety, and structured testing — documenting trade-offs and migration strategy.
- Integrated payment flow simulation, real-time chat prototype, and rating system — 
  practicing complex business logic implementation.
- Wrote unit & integration tests with Jest/Supertest; documented API endpoints with OpenAPI/Swagger.`,
        skills: [
          "TypeScript",
          "NestJS",
          "Express.js",
          "Prisma",
          "PostgreSQL",
          "JWT",
          "REST API Design",
          "Security Best Practices",
          "Testing (Jest/Supertest)",
          "System Design",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "personal-bonohono",
    companyName: "BonoHono (Personal Project)",
    companyLogo: "https://github.com/saken78.png",
    companyWebsite: "https://github.com/saken78/bonohono",
    positions: [
      {
        id: "1",
        title: "Hono - Backend",
        employmentPeriod: {
          start: "04.2026",
        },
        employmentType: "Personal Project",
        icon: <TerminalIcon />,
        description: `- Built backend service with Hono + Bun + Prisma + TypeScript — 
  exploring modern runtime performance and developer experience trade-offs.
- Designed authentication module with JWT refresh token rotation, 
  separating auth logic from business services for better testability.
- Implemented structured logging, error handling middleware, and environment-based configuration 
  following 12-factor app principles.
- Added integration tests for auth flows; documented architecture decisions 
  (why Hono over Express? why Bun over Node?) in README for knowledge sharing.
- Used this project as learning vehicle for: advanced TypeScript patterns, 
  database migration strategies, and performance benchmarking.`,
        skills: [
          "TypeScript",
          "Hono",
          "Bun",
          "Prisma",
          "PostgreSQL",
          "JWT",
          "Testing",
          "Performance Optimization",
          "Documentation",
        ],
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "learning-journey",
    companyName: "Self-Directed Learning",
    companyLogo: undefined,
    positions: [
      {
        id: "1",
        title: "Independent Learner — Systems & Language Exploration",
        employmentPeriod: {
          start: "2024",
        },
        employmentType: "Self-Education",
        icon: <GraduationCapIcon />,
        description: `- Studied Rust via Actix-web project: learned memory safety, ownership model, 
  and systems programming concepts by building a simple API server.
- Practiced Java fundamentals through small projects (color conversion, search engine) 
  focusing on OOP principles, data structures, and algorithm implementation.
- Explored Linux desktop customization (Hyprland, QML) to understand 
  window management, compositor architecture, and user experience design.
- Documented learnings via commit messages, READMEs, and architecture notes 
  to build long-term knowledge repository.`,
        skills: [
          "Rust",
          "Actix-web",
          "Java",
          "OOP",
          "Data Structures",
          "Linux Desktop",
          "Hyprland",
          "Self-Learning Methodology",
        ],
      },
    ],
  },
]
