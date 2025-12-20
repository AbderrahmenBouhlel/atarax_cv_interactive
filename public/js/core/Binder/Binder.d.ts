import type BaseComponent from "../Components/BaseComponent.js";
import { DataBindDirective } from "./binders/directives/DataBindDirective.js";
import DataComponentDirective from "./binders/directives/DataComponentDirective.js";
import DataForDirective from "./binders/directives/DataForDirective.js";
import DataIfDirective from "./binders/directives/DataIfDirective.js";
import DataOnClickDirective from "./binders/directives/DataOnClickDirective.js";
import DataRouterViewDirective from "./binders/directives/DataRouterViewDirective.js";
import ContextStack from "./context/ContextStack.js";
export default class Binder {
    rootElement: HTMLElement | null;
    dataBindDirective: DataBindDirective;
    dataOnClickDirective: DataOnClickDirective;
    dataForDirective: DataForDirective;
    dataIfDirective: DataIfDirective;
    dataComponentDirective: DataComponentDirective;
    dataRouterViewDirective: DataRouterViewDirective;
    contextStack: ContextStack;
    component: BaseComponent;
    private scheduled;
    constructor(component: BaseComponent);
    initialize(root: HTMLElement): void;
    bind(element: HTMLElement): void;
    unbind(): void;
    schedularChangeDetection(): void;
    private runChangeDetection;
}
//# sourceMappingURL=Binder.d.ts.map