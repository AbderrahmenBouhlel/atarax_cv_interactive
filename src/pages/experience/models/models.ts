export enum ExperienceType {
  FULL_STACK = "full-stack",
  INTERNSHIP = "internship",
  BACKEND = "backend",
  FRONTEND = "frontend",
}

export const  EXPERIENCE_TYPES_LIST : Array<ExperienceType> = [
  ExperienceType.FULL_STACK,
  ExperienceType.INTERNSHIP,
  ExperienceType.BACKEND,
  ExperienceType.FRONTEND,
];

export type ExperienceDate = {
  start: string;          // ISO: "2023-01"
  end?: string;           // ISO or undefined for "Present"
  display: string;        // "2023 - 2024", "Summer 2023"
};


export type TechItem = {
  id: string;
  label: string;          // "React", "Node.js", "Docker"
};



