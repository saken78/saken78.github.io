import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Bintang ",
  lastName: "Rias",
  displayName: "Saken",
  username: "Saken",
  gender: "male",
  pronouns: "he/him",
  bio: "Open Source Contributor.",
  flipSentences: [
    "Open Source Contributor.",
    "Creating with code. Small details matter.",
    "System Designer",
  ],
  address: "Surabaya, Indonesia",
  phoneNumber: "MDg5NjE3MDg2MTU=", // E.164 format, base64 encoded (https://t.io.vn/base64-string-converter)
  email: "c2FrZW5zcG90QGdtYWlsLmNvbQ==", // base64 encoded
  website: "https://saken.my.id",
  jobTitle: "Backend Engineer",

  jobs: [
    // {
    //   title: "Backend Engineer",
    //   company: "shadcncraft",
    //   // website: "https://shadcncraft.com",
    //   // experienceId: "shadcncraft",
    // },
    // {
    //   title: "Founder",
    //   company: "Quaric",
    //   // website: "https://quaric.com",
    //   // experienceId: "quaric",
    // },
  ],

  about: `
- Backend Engineer focused on building scalable systems and understanding how real-world architectures operate under load.
- Currently deepening knowledge in system design, including APIs, databases, caching strategies, and distributed system fundamentals.
- Interested in moving beyond basic CRUD toward designing reliable, efficient, and production-ready backend systems.
- Builder at core — enjoy turning ideas into working systems while continuously refining architectural decisions through practice.
`,
  avatar:
    "https://avatars.githubusercontent.com/u/176381861?s=400&u=0702bdeeef40b0a2e3e352975f244f6239c11334&v=4",
  ogImage: "",
  namePronunciationUrl: "",
  timeZone: "Asia/Jakarta",
  keywords: ["saken", "saken pro", "saken 78"],
  dateCreated: "2024-11-12", // YYYY-MM-DD
}
