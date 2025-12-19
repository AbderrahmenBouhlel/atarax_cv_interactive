import State from "../../core/state/State.js";
import BaseComponent from "../../core/Components/BaseComponent.js";
import CmpLifeCycle from "../../core/decorators/CmpLifeCycle.js";


@CmpLifeCycle({
    html: "/html/home/home.html",
    css: "/css/home/home.css",
    tag: "home-page"
})
export default class HomePage extends BaseComponent {
    public titleState: State<string> ;
    public title:String  = "Hi, I am Abderrahmane" ;

    public counter: State<number> = new State<number>(0);


    constructor(){
        super();
        this.titleState = new State<string>("");
    }


    public handleEmailMeClick(event: Event): void {
        this.counter.set(this.counter.get() + 1);
    }

    public handleDownloadCVClick(event: Event): void {
        this.counter.set(this.counter.get() - 1);
    }

  
}