import BaseComponent from "../../core/Components/BaseComponent.js";
import CmpLifeCycle from "../../core/decorators/CmpLifeCycle.js";

import  StateArray from "../../core/state/StateArray.js";
import { EXPERIENCE_TIME_LINE } from "./const/experienceTimeLine.js";
import type Experience from "./models/Experience.js";


import { EXPERIENCE_TYPES_LIST, ExperienceType } from "./models/models.js";




@CmpLifeCycle({
    html: '/html/experience/experience.html',
    css: '/css/experience/experience.css',
    tag: 'experience-page'
})
export default class ExperiencePage extends BaseComponent {

    pageTitle: string = "Experience & Projects";
    pageDescription: string = "A collection of professional projects showcasing full-stack development, distributed systems, and modern web technologies.";

    projectsFilters: string[] = EXPERIENCE_TYPES_LIST ;

    timeLine: StateArray<Experience> = new StateArray<Experience>([...EXPERIENCE_TIME_LINE.experiences]);



    constructor(){
        super();
        console.log("ExperiencePage component initialized.");
        console.log(EXPERIENCE_TIME_LINE);
        setTimeout(() => {
            console.log("Adding new experience to timeline...");
            this.timeLine.push(
                {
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
                    description:
                        "Designed and implemented a scalable real-time messaging backend with WebSocket-based communication, message persistence, and user presence tracking. Focused on performance, fault tolerance, and clean service boundaries.",
                    techStack: [
                        { id: "node", label: "Node.js" },
                        { id: "socketio", label: "Socket.IO" },
                        { id: "postgres", label: "PostgreSQL" },
                        { id: "redis", label: "Redis" },
                    ],
                },
            );

        }, 5000);
    }

    

}