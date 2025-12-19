import type { ExperienceDate, ExperienceType, TechItem } from "./models.js";
export default interface Experience {
    id: string;
    title: string;
    subtitle: string;
    type: ExperienceType;
    date: ExperienceDate;
    description: string;
    techStack: TechItem[];
    badgeLabel?: string;
}
export interface Timeline {
    experiences: Experience[];
}
//# sourceMappingURL=Experience.d.ts.map