import StateArray from "../../../state/StateArray.js";
import Binder from "../../Binder.js";

import type { LoopContext,ValueWithContext } from "../../context/ContextStack.js";
import BaseDirective from "../BaseDirective.js";


type ArrayBound = {
    state: StateArray<any>;
    callBack: () => void;
}


export default class DataForDirective extends BaseDirective {

    // map any container element with its template clone
    private activeElements: Map<HTMLElement, HTMLElement[]> = new Map();
    private subscriptions: Map<HTMLElement, ArrayBound> = new Map();
    public binder: Binder;
    

    constructor(binder:Binder){
        super("for",3);
        this.binder = binder;
    }



    bind(rootElement:HTMLElement){
        // 1/ we fetch all elemnts with data-for attribute that do not have an ancestor with data-for attribute
        const forElements:Array<HTMLElement> = this.queryAll(rootElement,"[data-for]")
            .filter(el => !el.parentElement?.closest('[data-for]'))
            
        // loop over new for elements to ensure they have an entry in the forElementsMap    
        forElements.forEach((element) => {
            if (!this.activeElements.has(element)){
                this.activeElements.set(element, []);
            }
            // we remove any previously added elements from the DOM
            const previouslyAddedElements = this.activeElements.get(element);
            previouslyAddedElements?.forEach((addedEl) => {
                addedEl.remove();
            });



            element.hidden = false; // unhide the element in case it was hidden before

            // 1) process the for expression : expected syntax : item in items
            const evaluationResult  = this.evaluateForExpression(element);
            if (!evaluationResult) return;
            const {itemName , itemsCtx} = evaluationResult;


            let itemsArray = this.resolveItemsArray(itemsCtx);
            if (!itemsArray) itemsArray = [];
                
            // 3) for each item , 
            let addedElements: Array<HTMLElement> = this.renderList(element , itemName , itemsArray);

            // 4) keep track of added elements in the map
            this.activeElements.set( element , addedElements);

          
            // finally , hide the original element from the DOM
            element.hidden = true; 

            if (itemsCtx.value instanceof StateArray) {
                if (!this.subscriptions.has(element)) {
                    const callBack = () => {
                        this.binder.schedularChangeDetection();
                    };

                    itemsCtx.value.subscribe(callBack);
                    this.subscriptions.set(element, {
                        state: itemsCtx.value as StateArray<any>,
                        callBack
                    });
                }
            }
        });




    }

    /**
     * High-level orchestration for a single loop element
     */
    private processLoopElement(element: HTMLElement) {
        // 1. Prepare tracking
        if (!this.activeElements.has(element)) this.activeElements.set(element, []);

        // 2. Evaluate expression
        const evaluation = this.evaluateForExpression(element);
        if (!evaluation) return;
        const { itemName, itemsCtx } = evaluation;

        // 3. Clear existing clones
        this.clearActiveElements(element);

        // 4. Render & Bind new clones
        const itemsArray = this.resolveItemsArray(itemsCtx);
        element.hidden = false; // Ensure visibility for cloning
        const newClones = this.renderList(element, itemName, itemsArray);
        element.hidden = true;  // Hide original template

        // 5. Update Tracking
        this.activeElements.set(element, newClones);

        // 6. Manage Subscriptions
        this.setupStateSubscription(element, itemsCtx);
    }

    /**
     * Logic for rendering the list and applying the Gatekeeper pattern
     */
    private renderList(template: HTMLElement, itemName: string, items: any[]): HTMLElement[] {
        const added: HTMLElement[] = [];

        // Reverse for insertBefore logic to maintain order
        [...items].reverse().forEach((item, index) => {
            const clone = template.cloneNode(true) as HTMLElement;
            clone.removeAttribute('data-for');

            const context: LoopContext = {
                [itemName]: item,
                '$index': index,
                "$first": index === 0,
                "$last": index === items.length - 1
            };

            // Insert into DOM
            template.parentElement?.insertBefore(clone, template.nextSibling);

            // --- THE GATEKEEPER CYCLE ---
            clone.removeAttribute('data-for-item'); // Unlock
            this.binder.contextStack.push(context); // Push Context
            
            this.binder.bind(clone);                // Bind recursively
            
            this.binder.contextStack.pop();          // Pop Context
            clone.setAttribute('data-for-item', 'true'); // Lock
            // -----------------------------

            added.push(clone);
        });

        return added;
    }


    
    // --- HELPER UTILITIES ---
   
    private clearActiveElements(element: HTMLElement) {
        const activeClones = this.activeElements.get(element);
        activeClones?.forEach(clone => clone.remove());
        this.activeElements.set(element, []);
    }

    private setupStateSubscription(element: HTMLElement, itemsCtx: ValueWithContext<any>) {
        if (!(itemsCtx.value instanceof StateArray) || this.subscriptions.has(element)) return;
        const callBack = () => this.binder.schedularChangeDetection();

        itemsCtx.value.subscribe(callBack);

        this.subscriptions.set(element, {
            state: itemsCtx.value,
            callBack
        });
    }




    private evaluateForExpression(element:HTMLElement): any {
        const expression = element.getAttribute('data-for');
        if (!expression){
            console.warn("No expression provided for evaluation");
            return undefined;
        };

        // \s means a whitespace character , \w means a word character (alphanumeric or underscore)
        const match = expression.match(/^\s*(\w+)\s+in\s+([\w.]+)\s*$/);
        if (!match){
            console.error(`Invalid data-for expression: ${expression}`);
            return undefined;
        }

        const itemName = match[1];
        const itemsKey = match[2];

        const itemsValueContext: ValueWithContext<any> | undefined = this.binder.contextStack.resolve(itemsKey!);
        if (!itemsValueContext){
            console.error(`Items "${itemsKey}" not found in context stack`);
            return undefined;
        }

        return {
            itemName: itemName,
            itemsCtx: itemsValueContext
        }

    }

     // this method resolves the items value from the context stack and returns it as an array
    private resolveItemsArray(itemsCtx: ValueWithContext<any>): Array<any> {
        const items = itemsCtx.value;
        if (items instanceof StateArray){
            return items.get();
        } else if (Array.isArray(items)){
            return items;
        } else {
            console.error(`The items in data-for is not an array or StateArray.`);
            console.warn("an empty array will be used instead.");
            return   [];
        }
    }


    unbind(){
        this.subscriptions.forEach((bound, element) => {
            bound.state.unsubscribe(bound.callBack);
        });
        this.subscriptions.clear();
    }
 
}