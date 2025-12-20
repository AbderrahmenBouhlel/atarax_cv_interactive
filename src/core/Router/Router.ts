import BaseComponent from "../Components/BaseComponent.js";


export type Route = {
    path: string;
    component: new (...args: any[]) => BaseComponent;
};

export type CurrentRoute = {
  path: string;
  params: Record<string, string>;
  component: any;
};


export default class Router {
    static instance: Router | null = null; //singleton instance
    static globalRoutes: Route[] = []; // Storage for routes


    outlet!: HTMLElement ; // the data-router-view container
    currentInstance: BaseComponent | null = null; // currently rendered component

    routes: Route[] = [];  // list of user-defined routes
    currentRoute: CurrentRoute | null = null;

    constructor(outlet: HTMLElement) {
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



    navigateTo(path: string): void {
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
        }
    }


    // Method to "feed" the routes to the system before the router starts
    static registerRoutes(routes: Route[]) {
        this.globalRoutes = routes;
    }


    static getInstance(): Router {
        if (!this.instance) {
            throw new Error("Router not initialized. Call 'new Router(outlet)' first.");
        }   
        return this.instance;
    }
    getCurrentRoute(): string | null {
        return this.currentRoute ? this.currentRoute.path : null;
    }

}