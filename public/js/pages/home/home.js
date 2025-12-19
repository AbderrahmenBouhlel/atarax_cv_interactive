var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import State from "../../core/state/State.js";
import BaseComponent from "../../core/Components/BaseComponent.js";
import CmpLifeCycle from "../../core/decorators/CmpLifeCycle.js";
let HomePage = class HomePage extends BaseComponent {
    titleState;
    title = "Hi, I am Abderrahmane";
    counter = new State(0);
    constructor() {
        super();
        this.titleState = new State("");
    }
    handleEmailMeClick(event) {
        this.counter.set(this.counter.get() + 1);
    }
    handleDownloadCVClick(event) {
        this.counter.set(this.counter.get() - 1);
    }
};
HomePage = __decorate([
    CmpLifeCycle({
        html: "/html/home/home.html",
        css: "/css/home/home.css",
        tag: "home-page"
    }),
    __metadata("design:paramtypes", [])
], HomePage);
export default HomePage;
//# sourceMappingURL=home.js.map