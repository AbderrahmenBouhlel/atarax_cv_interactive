import BaseComponent from "../Components/BaseComponent.js";
export default class Router {
    static instance = null; //singleton instance
    static globalRoutes = []; // Storage for routes
    outlet; // the data-router-view container
    currentInstance = null; // currently rendered component
    routes = []; // list of user-defined routes
    currentRoute = null;
    constructor(outlet) {
        console.log("Initializing Router...");
        if (Router.instance) {
            console.warn("Router already instantiated.");
            return;
        }
        this.outlet = outlet;
        this.routes = Router.globalRoutes;
        Router.instance = this;
        window.addEventListener('popstate', () => {
            console.log("Popstate event detected.");
            this.navigateTo(window.location.pathname);
        });
        //Initial navigation
        const initialPath = window.location.pathname || '/';
        this.navigateTo(initialPath);
    }
    navigateTo(path) {
        console.log(`Navigating to ${path}...`);
        const route = this.routes.find(r => r.path === path);
        if (!route) {
            console.error(`Route for path ${path} not found.`);
            return;
        }
        if (this.currentRoute && this.currentRoute.path === path) {
            console.log(`Already on route ${path}, no action taken.`);
            return;
        }
        window.history.pushState({}, '', path);
        // clean up current component 
        if (this.currentInstance) {
            this.currentInstance.unmount();
        }
        // instantiate and render new component
        this.currentInstance = new route.component();
        this.currentInstance.mount(this.outlet);
        this.currentRoute = {
            path: route.path,
            params: {}, // TODO: extract params if needed
            component: this.currentInstance
        };
    }
    // Method to "feed" the routes to the system before the router starts
    static registerRoutes(routes) {
        this.globalRoutes = routes;
    }
    static getInstance() {
        if (!this.instance) {
            throw new Error("Router not initialized. Call 'new Router(outlet)' first.");
        }
        return this.instance;
    }
    getCurrentRoute() {
        return this.currentRoute ? this.currentRoute.path : null;
    }
}
//# sourceMappingURL=Router.js.map