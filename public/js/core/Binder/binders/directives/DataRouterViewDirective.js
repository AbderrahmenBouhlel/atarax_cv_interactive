import Router from "../../../Router/Router.js";
import BaseDirective from "../BaseDirective.js";
export default class DataRouterViewDirective extends BaseDirective {
    initialized = false;
    binder;
    constructor(binder) {
        super("router-view", 0);
        this.binder = binder;
    }
    bind(rootElement) {
        if (this.initialized)
            return;
        const outlet = rootElement.querySelector("[data-router-view]");
        if (!outlet)
            return;
        if (Router.instance) {
            console.warn("Multiple data-router-view detected. Only the first one is used.");
            this.initialized = true;
            return;
        }
        // intialize the router
        new Router(outlet);
        this.initialized = true;
    }
    unBind() {
        // intentionally empty
        // router-view is not reactive
    }
}
//# sourceMappingURL=DataRouterViewDirective.js.map