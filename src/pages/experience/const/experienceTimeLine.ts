import type { Timeline } from "../models/Experience.js";
import { ExperienceType } from "../models/models.js";


export const EXPERIENCE_TIME_LINE: Timeline = {
  experiences: [
    // ─────────────────────────────────────────
    // Existing entries (unchanged)
    // ─────────────────────────────────────────
    {
      id: "atarax-platform",
      title: "Platform Architect & Full-Stack Developer",
      subtitle: "Atarax Platform",
      type: ExperienceType.FULL_STACK,
      badgeLabel: "FULL-STACK",
      date: {
        start: "2023-01",
        end: "2024-12",
        display: "2023 - 2024",
      },
      description:
        "Architected and built a distributed communication platform with microservices architecture. Implemented multi-factor authentication, WebSocket real-time features, and asynchronous service communication using RabbitMQ. Developed both web and mobile versions.",
      techStack: [
        { id: "react", label: "React" },
        { id: "react-native", label: "React Native" },
        { id: "node", label: "Node.js" },
        { id: "rabbitmq", label: "RabbitMQ" },
        { id: "microservices", label: "Microservices" },
        { id: "postgres", label: "PostgreSQL" },
        { id: "docker", label: "Docker" },
      ],
    },

  ],
}



    // {
    //   id: "university-platform",
    //   title: "Full-Stack Developer",
    //   subtitle: "University Academic Platform",
    //   type: ExperienceType.INTERNSHIP,
    //   badgeLabel: "INTERNSHIP",
    //   date: {
    //     start: "2023-06",
    //     end: "2023-08",
    //     display: "Summer 2023",
    //   },
    //   description:
    //     "Developed a complete academic management system with role-based authentication, admin dashboard, and teacher interfaces. Implemented comprehensive CRUD operations and permission systems.",
    //   techStack: [
    //     { id: "angular", label: "Angular" },
    //     { id: "laravel", label: "Laravel" },
    //     { id: "mysql", label: "MySQL" },
    //     { id: "rest", label: "REST API" },
    //   ],
    // },

    // // ─────────────────────────────────────────
    // // New Experience #1
    // // ─────────────────────────────────────────
    // {
    //   id: "real-time-chat-engine",
    //   title: "Backend Developer",
    //   subtitle: "Real-Time Messaging Engine",
    //   type: ExperienceType.BACKEND,
    //   badgeLabel: "BACKEND",
    //   date: {
    //     start: "2022-10",
    //     end: "2023-02",
    //     display: "Late 2022 - Early 2023",
    //   },
    //   description:
    //     "Designed and implemented a scalable real-time messaging backend with WebSocket-based communication, message persistence, and user presence tracking. Focused on performance, fault tolerance, and clean service boundaries.",
    //   techStack: [
    //     { id: "node", label: "Node.js" },
    //     { id: "socketio", label: "Socket.IO" },
    //     { id: "postgres", label: "PostgreSQL" },
    //     { id: "redis", label: "Redis" },
    //   ],
    // },

    // // ─────────────────────────────────────────
    // // New Experience #2
    // // ─────────────────────────────────────────
    // {
    //   id: "component-ui-system",
    //   title: "Frontend Developer",
    //   subtitle: "Custom UI Component System",
    //   type: ExperienceType.FRONTEND,
    //   badgeLabel: "FRONTEND",
    //   date: {
    //     start: "2022-05",
    //     end: "2022-09",
    //     display: "Mid 2022",
    //   },
    //   description:
    //     "Built a reusable UI component system focused on consistency, accessibility, and performance. Implemented state-driven rendering, component isolation, and responsive layouts without relying on heavy external frameworks.",
    //   techStack: [
    //     { id: "typescript", label: "TypeScript" },
    //     { id: "react", label: "React" },
    //     { id: "css", label: "CSS" },
    //     { id: "html", label: "HTML" },
    //   ],
    // },

    // // ─────────────────────────────────────────
    // // New Experience #3
    // // ─────────────────────────────────────────
    // {
    //   id: "internal-tools-platform",
    //   title: "Full-Stack Developer",
    //   subtitle: "Internal Tools Platform",
    //   type: ExperienceType.FULL_STACK,
    //   badgeLabel: "FULL-STACK",
    //   date: {
    //     start: "2021-11",
    //     end: "2022-04",
    //     display: "2021 - 2022",
    //   },
    //   description:
    //     "Developed internal tools to automate workflows, manage data, and improve operational efficiency. Implemented secure authentication, role-based access control, and clean API boundaries between frontend and backend services.",
    //   techStack: [
    //     { id: "node", label: "Node.js" },
    //     { id: "express", label: "Express" },
    //     { id: "mysql", label: "MySQL" },
    //     { id: "react", label: "React" },
    //   ],
    // },
