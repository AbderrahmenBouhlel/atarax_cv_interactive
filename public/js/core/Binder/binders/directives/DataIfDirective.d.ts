import type Binder from "../../Binder.js";
import BaseDirective from "../BaseDirective.js";
import type { Bound } from "./DataBindDirective.js";
export default class DataIfDirective extends BaseDirective {
    onIfBindMap: Map<HTMLElement, Bound>;
    binder: Binder;
    constructor(binder: Binder);
    anchors: Map<HTMLElement, Comment>;
    bind(rootElement: HTMLElement): void;
    private setUpElement;
    unBind(): void;
}
//# sourceMappingURL=DataIfDirective.d.ts.map