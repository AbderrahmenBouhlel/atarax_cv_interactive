import State from "../../../state/State.js";

import type Binder from "../../Binder.js";

import type { ValueWithContext } from "../../context/ContextStack.js";

import BaseDirective from "../BaseDirective.js";


export type Bound = {
    state: State<any>;
    callBack: (value: any) => void;
}

export class DataBindDirective extends BaseDirective{
    
    public onBindMap: Map<HTMLElement , Bound> = new Map();
    public binder:Binder ;

    constructor(binder:Binder){
        super("bind",1);
        this.binder = binder;
    }


    bind(rootElement:HTMLElement){

        // get all elements with data-bind attribute that do not have an ancestor with data-for attribute
        // also they dont have ancestor that is a data-for item container
        // also they dont have ancestor with data-component attribute
        // this ensure what inside data-component is handled by its own binder and what inside data-for items is handled by data-for directive in their specific context
        const boundElements: Array<HTMLElement> = this.queryAllScoped(rootElement,"[data-bind]").filter((element) => {
            return this.noAncestorWith(element,'data-for', rootElement)
                && !this.isDataForItem(element , rootElement) 
                && !this.isDataComponentItem(element,rootElement);
        }) as Array<HTMLElement>;

  

        boundElements.forEach((element) => {
            if(element.hasAttribute('data-for')){
                console.warn(`Element cannot have both data-bind and data-for attributes. The data-for attribute will be ignored on this element:`, element);
                element.removeAttribute('data-for');
            }

            const bindKey = element.getAttribute('data-bind');
            if (!bindKey) return;
            const valueWithContext: ValueWithContext<any> | undefined = this.binder.contextStack.resolve(bindKey);
            if (!valueWithContext) return;
            const {value} = valueWithContext;
            
            // check if the element is already bound
            if (this.onBindMap.has(element)){
                // its alredy bound , just update the text and stop
                const currentValue = (value instanceof State) ? value.get() : value;
                element.textContent = String(currentValue);
                return;
            };

            // if element is not yet bound , we bind it now
            // if the value to be bound is a State , make the element subscribe to its changes
            if (value && value instanceof State){
                const callBack = () => {
                    this.binder.schedularChangeDetection();
                };
                value.subscribe(callBack);
                this.onBindMap.set(element, {state: value, callBack: callBack});
                element.textContent = String(value.get());
            } else if (value !== undefined){ 
                element.textContent = String(value);
            }
        });
    }


    unBind(){
        this.onBindMap.forEach((bound, element) => {
            bound.state.unsubscribe(bound.callBack);
        });
        this.onBindMap.clear();
    }
}