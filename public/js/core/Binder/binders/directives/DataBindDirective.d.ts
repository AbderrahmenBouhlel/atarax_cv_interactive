import State from "../../../state/State.js";
import type Binder from "../../Binder.js";
import BaseDirective from "../BaseDirective.js";
export type Bound = {
    state: State<any>;
    callBack: (value: any) => void;
};
export declare class DataBindDirective extends BaseDirective {
    onBindMap: Map<HTMLElement, Bound>;
    binder: Binder;
    constructor(binder: Binder);
    bind(rootElement: HTMLElement): void;
    unBind(): void;
}
//# sourceMappingURL=DataBindDirective.d.ts.map