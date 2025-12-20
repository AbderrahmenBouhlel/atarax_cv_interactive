var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import BaseComponent from "../../core/Components/BaseComponent.js";
import CmpLifeCycle from "../../core/decorators/CmpLifeCycle.js";
import StateArray from "../../core/state/StateArray.js";
import { EXPERIENCE_TIME_LINE } from "./const/experienceTimeLine.js";
import { EXPERIENCE_TYPES_LIST, ExperienceType } from "./models/models.js";
let ExperiencePage = class ExperiencePage extends BaseComponent {
    pageTitle = "Experience & Projects";
    pageDescription = "A collection of professional projects showcasing full-stack development, distributed systems, and modern web technologies.";
    projectsFilters = EXPERIENCE_TYPES_LIST;
    timeLine = new StateArray([...EXPERIENCE_TIME_LINE.experiences]);
    constructor() {
        super();
        console.log("ExperiencePage component initialized.");
        console.log(EXPERIENCE_TIME_LINE);
        setTimeout(() => {
            console.log("Adding new experience to timeline...");
            this.timeLine.push({
                id: "real-time-chat-engine",
                title: "Backend Developer",
                subtitle: "Real-Time Messaging Engine",
                type: ExperienceType.BACKEND,
                badgeLabel: "BACKEND",
                date: {
                    start: "2022-10",
                    end: "2023-02",
                    display: "Late 2022 - Early 2023",
                },
                description: "Designed and implemented a scalable real-time messaging backend with WebSocket-based communication, message persistence, and user presence tracking. Focused on performance, fault tolerance, and clean service boundaries.",
                techStack: [
                    { id: "node", label: "Node.js" },
                    { id: "socketio", label: "Socket.IO" },
                    { id: "postgres", label: "PostgreSQL" },
                    { id: "redis", label: "Redis" },
                ],
            });
        }, 5000);
    }
};
ExperiencePage = __decorate([
    CmpLifeCycle({
        html: '/html/experience/experience.html',
        css: '/css/experience/experience.css',
        tag: 'experience-page'
    }),
    __metadata("design:paramtypes", [])
], ExperiencePage);
export default ExperiencePage;
//# sourceMappingURL=experience.js.map