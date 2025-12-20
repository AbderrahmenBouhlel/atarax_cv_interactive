import BaseComponent from "../../core/Components/BaseComponent.js";
import State from "../../core/state/State.js";
export default class MainLayout extends BaseComponent {
    extendSideBar: State<boolean>;
    toggleSideBar(): void;
    constructor();
    navigateToHome([event]: [Event]): void;
    navigateToContact([event]: [Event]): void;
    navigateToExperience([event]: [Event]): void;
}
//# sourceMappingURL=mainLayout.d.ts.map