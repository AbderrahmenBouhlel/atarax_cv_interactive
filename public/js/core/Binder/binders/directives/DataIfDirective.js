import State from "../../../state/State.js";
import BaseDirective from "../BaseDirective.js";
export default class DataIfDirective extends BaseDirective {
    onIfBindMap = new Map();
    binder;
    constructor(binder) {
        super("if", 0);
        this.binder = binder;
    }
    anchors = new Map();
    bind(rootElement) {
        // give the outermost elements with data-if attribute and no ancestor with data-for attribute , and not being a part of a data-for item
        // and not being a part of a data-component -> handled by its own binder
        const newElements = this.queryAllScoped(rootElement, "[data-if]")
            .filter(el => this.noAncestorWith(el, 'data-if', rootElement) && this.noAncestorWith(el, 'data-for', rootElement) && !this.isDataForItem(el, rootElement));
        newElements.forEach(el => {
            if (!this.anchors.has(el)) {
                this.setUpElement(el); // Create the anchor and subscribe
            }
        });
        this.anchors.forEach((comment, element) => {
            const conditionKey = element.getAttribute('data-if');
            if (!conditionKey)
                return;
            const conditionCtx = this.binder.contextStack.resolve(conditionKey);
            if (!conditionCtx)
                return;
            const { value } = conditionCtx;
            const isTruthy = value instanceof State ? value.get() : !!value;
            if (!isTruthy && element.isConnected) {
                // Replace the element with the comment anchor
                element.replaceWith(comment);
            }
            else if (isTruthy && !element.isConnected && comment.isConnected) {
                comment.replaceWith(element);
                // check if any sub elments uses data-if directive and deal with them 
                // ! we use dataIdDirective.bind again to handle nested data-if directives 
                // ! not to confuse with using the dataBinder.bind which will handle all directives
                this.bind(element);
            }
        });
    }
    setUpElement(element) {
        const conditionKey = element.getAttribute('data-if');
        if (!conditionKey)
            return;
        const { value } = this.binder.contextStack.resolve(conditionKey) || {};
        if (value instanceof State) {
            const callBack = () => {
                this.binder.schedularChangeDetection();
            };
            value.subscribe(callBack);
            this.onIfBindMap.set(element, { state: value, callBack: callBack });
        }
        const anchor = document.createComment(`if-anchor for ${conditionKey}`);
        this.anchors.set(element, anchor);
    }
    unBind() {
        this.onIfBindMap.forEach((bound) => {
            bound.state.unsubscribe(bound.callBack);
        });
        this.onIfBindMap.clear();
        this.anchors.clear(); // Important!
    }
}
//# sourceMappingURL=DataIfDirective.js.map