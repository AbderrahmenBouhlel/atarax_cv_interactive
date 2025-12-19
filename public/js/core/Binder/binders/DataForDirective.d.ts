import StateArray from "../../state/StateArray.js";
import type Binder from "../Binder.js";
import BaseDirective from "./BaseDirective.js";
type ArrayBound = {
    state: StateArray<any>;
    callBack: () => void;
};
export default class DataForDirective extends BaseDirective {
    onBindMap: Map<HTMLElement, ArrayBound>;
    binder: Binder;
    constructor(binder: Binder);
    bind(rootElement: HTMLElement): void;
    private resolveItemsArray;
    private handleForElment;
    private evaluateForExpression;
    private getContextStack;
    unbind(): void;
}
export {};
//# sourceMappingURL=DataForDirective.d.ts.map