import State from "../../../state/State.js";
import BaseDirective from "../BaseDirective.js";
export class DataBindDirective extends BaseDirective {
    onBindMap = new Map();
    binder;
    constructor(binder) {
        super("bind", 1);
        this.binder = binder;
    }
    bind(rootElement) {
        const boundElements = this.queryAll(rootElement, "[data-bind]").filter((element) => {
            return !element.closest('[data-for]') && !this.isDataForItem(element);
        });
        boundElements.forEach((element) => {
            const bindKey = element.getAttribute('data-bind');
            if (!bindKey)
                return;
            const valueWithContext = this.binder.contextStack.resolve(bindKey);
            if (!valueWithContext)
                return;
            const { value } = valueWithContext;
            // check if the element is already bound
            if (this.onBindMap.has(element)) {
                // its alredy bound , just update the text and stop
                const currentValue = (value instanceof State) ? value.get() : value;
                element.textContent = String(currentValue);
                return;
            }
            ;
            // if element is not yet bound , we bind it now
            // if the value to be bound is a State , make the element subscribe to its changes
            if (value && value instanceof State) {
                const callBack = () => {
                    this.binder.schedularChangeDetection();
                };
                value.subscribe(callBack);
                this.onBindMap.set(element, { state: value, callBack: callBack });
                element.textContent = String(value.get());
            }
            else if (value !== undefined) {
                element.textContent = String(value);
            }
        });
    }
    unBind() {
        this.onBindMap.forEach((bound, element) => {
            bound.state.unsubscribe(bound.callBack);
        });
        this.onBindMap.clear();
    }
}
//# sourceMappingURL=DataBindDirective.js.map