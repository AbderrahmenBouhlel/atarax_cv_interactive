import BaseComponent from "../../core/Components/BaseComponent.js";
import CmpLifeCycle from "../../core/decorators/CmpLifeCycle.js";
import State from "../../core/state/State.js";



@CmpLifeCycle({
    html: "/html/mainLayout/mainLayout.html",
    css: "/css/mainLayout/mainLayout.css",
    tag: "main-layout"
})
export default class MainLayout extends BaseComponent {


    public extendSideBar : State<boolean> = new State<boolean>(false);



    public toggleSideBar(): void {
        this.extendSideBar.set(!this.extendSideBar.get());
    }


}