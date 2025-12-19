import State from "../../state/State.js";
import BaseDirective from "./BaseDirective.js";
export default class DataIfDirective extends BaseDirective {
    onBindMap = new Map();
    binder;
    constructor(binder) {
        super("if", 0);
        this.binder = binder;
    }
    bind(rootElement) {
        // give the outermost elements with data-if attribute and no ancestor with data-for attribute
        const ifElements = this.queryAll(rootElement, "[data-if]")
            .filter(el => this.noAncestorWith(el, 'data-if') && this.noAncestorWith(el, 'data-for'));
        ifElements.forEach((element) => {
            const condition = element.getAttribute('data-if');
            if (!condition)
                return;
            const conditionCtx = this.binder.contextStack.resolve(condition);
            if (!conditionCtx)
                return;
            const { value } = conditionCtx;
            const isTruthy = value instanceof State ? value.get() : !!value;
            if (!isTruthy) {
                element.remove();
            }
            else {
                element.removeAttribute('data-if');
                // check if any sub elments uses data-if directive and deal with them 
                // ! we use dataIdDirective.bind again to handle nested data-if directives 
                // ! not to confuse with using the dataBinder.bind which will handle all directives
                this.bind(element);
            }
            if (value instanceof State) {
                const callBack = () => {
                    this.binder.schedularChangeDetection();
                };
                value.subscribe(callBack);
                this.onBindMap.set(element, { state: value, callBack: callBack });
            }
        });
    }
    unBind() {
        this.onBindMap.forEach((bound, element) => {
            bound.state.unsubscribe(bound.callBack);
        });
        this.onBindMap.clear();
    }
    // true only if the element is the outermost element with the given attribute
    noAncestorWith(element, attribute) {
        return !element.parentElement?.closest(`[${attribute}]`);
    }
}
//# sourceMappingURL=DataIfDirective.js.map