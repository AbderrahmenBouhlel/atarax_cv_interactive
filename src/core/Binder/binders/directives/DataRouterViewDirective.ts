
import Router from "../../../Router/Router.js";
import type Binder from "../../Binder.js";
import BaseDirective from "../BaseDirective.js";




export default class DataRouterViewDirective extends BaseDirective {

    private initialized = false;
    private binder: Binder;

    constructor(binder: Binder) {
        super("router-view", 0);
        this.binder = binder;
    }

    bind(rootElement: HTMLElement) {
        if (this.initialized) return;
        const outlet = rootElement.querySelector("[data-router-view]") as HTMLElement | null;
        if (!outlet) return;

        if (Router.instance) {
            console.warn("Multiple data-router-view detected. Only the first one is used.");
            this.initialized = true;
            return;
        }

        // intialize the router
        new Router(outlet);
        this.initialized = true;
    }

    public unBind() {
        // intentionally empty
        // router-view is not reactive
    }

}
