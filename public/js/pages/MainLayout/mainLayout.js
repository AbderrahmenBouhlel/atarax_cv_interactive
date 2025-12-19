var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import BaseComponent from "../../core/Components/BaseComponent.js";
import CmpLifeCycle from "../../core/decorators/CmpLifeCycle.js";
import State from "../../core/state/State.js";
let MainLayout = class MainLayout extends BaseComponent {
    extendSideBar = new State(false);
    toggleSideBar() {
        this.extendSideBar.set(!this.extendSideBar.get());
    }
};
MainLayout = __decorate([
    CmpLifeCycle({
        html: "/html/mainLayout/mainLayout.html",
        css: "/css/mainLayout/mainLayout.css",
        tag: "main-layout"
    })
], MainLayout);
export default MainLayout;
//# sourceMappingURL=mainLayout.js.map