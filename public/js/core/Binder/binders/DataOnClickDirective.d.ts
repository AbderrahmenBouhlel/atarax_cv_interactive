import type ContextStack from "../context/ContextStack.js";
import BaseDirective from "./BaseDirective.js";
export default class DataOnClickDirective extends BaseDirective {
    onClickMap: Map<HTMLElement, EventListener>;
    constructor();
    bind(rootElement: HTMLElement, context: ContextStack): void;
    unbind(): void;
}
//# sourceMappingURL=DataOnClickDirective.d.ts.map