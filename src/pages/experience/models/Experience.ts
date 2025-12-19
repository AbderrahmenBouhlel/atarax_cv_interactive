import type { ExperienceDate, ExperienceType, TechItem } from "./models.js";


export default interface Experience {
    id: string;

    title: string;               // "Software Engineer", "Web Developer Intern"
    subtitle: string;             // "Yatityir Messaging App", "E-Commerce Platform"
    
    type: ExperienceType;        // ExperienceType.FULL_STACK, ExperienceType.INTERNSHIP, etc.
    date: ExperienceDate;        // { start: "2023-01", end: "2024-06", display: "2023 - 2024" }
   
    description: string;         // Detailed description of the role and responsibilities
    
    techStack: TechItem[];      // Array of technologies used in this experience

    badgeLabel?: string;        // Optional badge label, e.g., "Internship", "Contract"

}




export interface Timeline {
  experiences: Experience[];
}