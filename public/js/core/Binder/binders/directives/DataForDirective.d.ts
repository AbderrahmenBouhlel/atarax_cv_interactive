import Binder from "../../Binder.js";
import BaseDirective from "../BaseDirective.js";
export default class DataForDirective extends BaseDirective {
    private activeElements;
    private subscriptions;
    binder: Binder;
    constructor(binder: Binder);
    bind(rootElement: HTMLElement): void;
    /**
     * High-level orchestration for a single loop element
     */
    private processLoopElement;
    /**
     * Logic for rendering the list and applying the Gatekeeper pattern
     */
    private renderList;
    private clearActiveElements;
    private setupStateSubscription;
    private evaluateForExpression;
    private resolveItemsArray;
    unbind(): void;
}
//# sourceMappingURL=DataForDirective.d.ts.map