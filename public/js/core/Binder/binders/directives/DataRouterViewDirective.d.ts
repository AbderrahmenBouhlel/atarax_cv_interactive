import type Binder from "../../Binder.js";
import BaseDirective from "../BaseDirective.js";
export default class DataRouterViewDirective extends BaseDirective {
    private initialized;
    private binder;
    constructor(binder: Binder);
    bind(rootElement: HTMLElement): void;
    unBind(): void;
}
//# sourceMappingURL=DataRouterViewDirective.d.ts.map