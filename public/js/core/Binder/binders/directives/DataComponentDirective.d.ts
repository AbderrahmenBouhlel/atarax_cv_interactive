import type BaseComponent from "../../../Components/BaseComponent.js";
import type Binder from "../../Binder.js";
import BaseDirective from "../BaseDirective.js";
export default class DataComponentDirective extends BaseDirective {
    binder: Binder;
    childComponentsMap: Map<HTMLElement, BaseComponent>;
    constructor(binder: Binder);
    bind(rootElement: HTMLElement): Promise<void>;
    unbind(): void;
}
//# sourceMappingURL=DataComponentDirective.d.ts.map