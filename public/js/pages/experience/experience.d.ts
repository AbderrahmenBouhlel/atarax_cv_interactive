import BaseComponent from "../../core/Components/BaseComponent.js";
import StateArray from "../../core/state/StateArray.js";
import type Experience from "./models/Experience.js";
export default class ExperiencePage extends BaseComponent {
    pageTitle: string;
    pageDescription: string;
    projectsFilters: string[];
    timeLine: StateArray<Experience>;
    constructor();
}
//# sourceMappingURL=experience.d.ts.map