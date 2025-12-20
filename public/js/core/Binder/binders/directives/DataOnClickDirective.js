import ContextStack from "../../context/ContextStack.js";
import BaseDirective from "../BaseDirective.js";
export default class DataOnClickDirective extends BaseDirective {
    onClickMap = new Map();
    constructor() {
        super("on-click", 2);
    }
    bind(rootElement, context) {
        // get all elements with data-on-click attribute that do not have an ancestor with data-for attribute
        // also they dont have ancestor that is a data-for item container
        // also they dont have ancestor with data-component attribute
        // this ensure what inside data-component is handled by its own binder and what inside data-for items is handled by data-for directive in their specific context
        const clickElements = this.queryAllScoped(rootElement, "[data-on-click]").filter((el) => {
            return this.noAncestorWith(el, 'data-for', rootElement) && !this.isDataForItem(el, rootElement) && !this.isDataComponentItem(el, rootElement);
        });
        clickElements.forEach((element) => {
            const methodName = element.getAttribute('data-on-click');
            if (!methodName)
                return;
            const methodValueContext = context.resolveMethode(methodName);
            if (!methodValueContext)
                return;
            const existingListener = this.onClickMap.get(element);
            if (existingListener) {
                // already has a listener , no need to add another
                return;
            }
            ;
            const eventListner = (event) => {
                try {
                    const methode = methodValueContext.value;
                    const context = methodValueContext.context;
                    methode.call(context, [event]);
                }
                catch (err) {
                    console.error(`Error calling ${methodName}`, err);
                }
            };
            this.onClickMap.set(element, eventListner);
            element.addEventListener('click', eventListner);
        });
    }
    unbind() {
        this.onClickMap.forEach((eventListener, element) => {
            element.removeEventListener('click', eventListener);
        });
        this.onClickMap.clear();
    }
}
;
//# sourceMappingURL=DataOnClickDirective.js.map