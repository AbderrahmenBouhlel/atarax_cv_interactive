import type Binder from "../Binder.js";
import BaseDirective from "./BaseDirective.js";
import type { Bound } from "./DataBindDirective.js";
export default class DataIfDirective extends BaseDirective {
    onBindMap: Map<HTMLElement, Bound>;
    binder: Binder;
    constructor(binder: Binder);
    bind(rootElement: HTMLElement): void;
    unBind(): void;
    private noAncestorWith;
}
//# sourceMappingURL=DataIfDirective.d.ts.map