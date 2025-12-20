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
    static instance: Router | null;
    static globalRoutes: Route[];
    outlet: HTMLElement;
    currentInstance: BaseComponent | null;
    routes: Route[];
    currentRoute: CurrentRoute | null;
    constructor(outlet: HTMLElement);
    navigateTo(path: string): void;
    static registerRoutes(routes: Route[]): void;
    static getInstance(): Router;
    getCurrentRoute(): string | null;
}
//# sourceMappingURL=Router.d.ts.map