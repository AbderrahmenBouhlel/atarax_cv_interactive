import StateArray from "../../state/StateArray.js";
import BaseDirective from "./BaseDirective.js";
export default class DataForDirective extends BaseDirective {
    onBindMap = new Map();
    binder;
    constructor(binder) {
        super("for", 3);
        this.binder = binder;
    }
    bind(rootElement) {
        // 1/ we fetch all elemnts with data-for attribute that do not have an ancestor with data-for attribute
        const forElements = this.queryAll(rootElement, "[data-for]")
            .filter(el => !el.parentElement?.closest('[data-for]'));
        forElements.forEach((element) => {
            // 1) process the for expression
            // expected syntax : item in items
            // ex : "item in items" , "user in user.list" etc 
            const evaluationResult = this.evaluateForExpression(element);
            if (!evaluationResult)
                return;
            const { itemName, itemsCtx } = evaluationResult;
            let itemsArray = this.resolveItemsArray(itemsCtx);
            if (!itemsArray)
                itemsArray = [];
            // 3) for each item , 
            this.handleForElment(element, itemName, itemsArray);
            // 10/ finally , hide the original element from the DOM
            element.hidden = true;
            if (itemsCtx.value instanceof StateArray) {
                // subscribe to changes in the StateArray
                const callBack = () => {
                    this.binder.schedularChangeDetection();
                };
                itemsCtx.value.subscribe(callBack);
                this.onBindMap.set(element, { state: itemsCtx.value, callBack: callBack });
            }
        });
    }
    // this method resolves the items value from the context stack and returns it as an array
    resolveItemsArray(itemsCtx) {
        const items = itemsCtx.value;
        if (items instanceof StateArray) {
            return items.get();
        }
        else if (Array.isArray(items)) {
            return items;
        }
        else {
            console.error(`The items in data-for is not an array or StateArray.`);
            console.warn("an empty array will be used instead.");
            return [];
        }
    }
    // this method takes care of creating , inserting , and binding of a new elment for each item in the items array
    handleForElment(forElment, itemName, itemsArray) {
        const addedElements = [];
        [...itemsArray].reverse().forEach((item, index) => {
            // 4 / create a deep copy of the element 
            const newElement = forElment.cloneNode(true);
            // 5 / remove data-for attribute ,
            newElement.removeAttribute('data-for');
            // 6 / create and push new loop context
            const newContext = {
                [itemName]: item,
                '$index': index,
                "$first": index === 0,
                "$last": index === itemsArray.length - 1
            };
            this.getContextStack().push(newContext);
            // 7/ insert the new element after the original element
            forElment.parentElement?.insertBefore(newElement, forElment.nextSibling);
            // 8/ bind the new element recursively
            this.binder.bind(newElement);
            // 9/ pop the loop context
            this.getContextStack().pop();
            // 11/ keep track of added elements
            addedElements.push(newElement);
        });
        return addedElements;
    }
    evaluateForExpression(element) {
        const expression = element.getAttribute('data-for');
        if (!expression) {
            console.warn("No expression provided for evaluation");
            return undefined;
        }
        ;
        // \s means a whitespace character , \w means a word character (alphanumeric or underscore)
        const match = expression.match(/^\s*(\w+)\s+in\s+([\w.]+)\s*$/);
        if (!match) {
            console.error(`Invalid data-for expression: ${expression}`);
            return undefined;
        }
        const itemName = match[1];
        const itemsKey = match[2];
        const itemsValueContext = this.getContextStack().resolve(itemsKey);
        if (!itemsValueContext) {
            console.error(`Items "${itemsKey}" not found in context stack`);
            return undefined;
        }
        return {
            itemName: itemName,
            itemsCtx: itemsValueContext
        };
    }
    getContextStack() {
        return this.binder.contextStack;
    }
    unbind() {
        this.onBindMap.forEach((bound, element) => {
            bound.state.unsubscribe(bound.callBack);
        });
        this.onBindMap.clear();
    }
}
//# sourceMappingURL=DataForDirective.js.map