import BaseComponent from "../../core/Components/BaseComponent.js";
import CmpLifeCycle from "../../core/decorators/CmpLifeCycle.js";
import Router from "../../core/Router/Router.js";
import State from "../../core/state/State.js";



@CmpLifeCycle({
    html: "/html/mainLayout/mainLayout.html",
    css: "/css/mainLayout/mainLayout.css",
    tag: "main-layout"
})
export default class MainLayout extends BaseComponent {


    public extendSideBar : State<boolean> = new State<boolean>(false);



    public toggleSideBar(): void {
        console.log("Toggling sidebar...");
        this.extendSideBar.set(!this.extendSideBar.get());
    }


    constructor() {
        super();
    }


    navigateToHome([event]:[Event]): void {
        event.preventDefault();
        Router.getInstance().navigateTo("/");
    }

    navigateToContact([event]:[Event]): void {
        event.preventDefault();
        Router.getInstance().navigateTo("/contact");
    }

    navigateToExperience([event]:[Event]): void {
        event.preventDefault();
        Router.getInstance().navigateTo("/experience");
    }

}