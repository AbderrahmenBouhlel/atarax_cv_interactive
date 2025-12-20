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
import Router from "../../core/Router/Router.js";
import State from "../../core/state/State.js";
let MainLayout = class MainLayout extends BaseComponent {
    extendSideBar = new State(false);
    toggleSideBar() {
        console.log("Toggling sidebar...");
        this.extendSideBar.set(!this.extendSideBar.get());
    }
    constructor() {
        super();
    }
    navigateToHome([event]) {
        event.preventDefault();
        Router.getInstance().navigateTo("/");
    }
    navigateToContact([event]) {
        event.preventDefault();
        Router.getInstance().navigateTo("/contact");
    }
    navigateToExperience([event]) {
        event.preventDefault();
        Router.getInstance().navigateTo("/experience");
    }
};
MainLayout = __decorate([
    CmpLifeCycle({
        html: "/html/mainLayout/mainLayout.html",
        css: "/css/mainLayout/mainLayout.css",
        tag: "main-layout"
    }),
    __metadata("design:paramtypes", [])
], MainLayout);
export default MainLayout;
//# sourceMappingURL=mainLayout.js.map