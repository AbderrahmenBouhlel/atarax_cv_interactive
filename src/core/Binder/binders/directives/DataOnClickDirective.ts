
import ContextStack from "../../context/ContextStack.js";
import BaseDirective from "../BaseDirective.js";


export default class DataOnClickDirective extends BaseDirective {

    public onClickMap: Map<HTMLElement , EventListener> = new Map();

    public constructor(){
        super("on-click",2);
    }

    public bind(  rootElement:HTMLElement, context:ContextStack){

        // get all elements with data-on-click attribute that do not have an ancestor with data-for attribute
        // also they dont have ancestor that is a data-for item container
        // also they dont have ancestor with data-component attribute
        // this ensure what inside data-component is handled by its own binder and what inside data-for items is handled by data-for directive in their specific context
        const clickElements: Array<HTMLElement> = this.queryAllScoped(rootElement,"[data-on-click]").filter((el) => {
            return this.noAncestorWith(el, 'data-for',rootElement) && !this.isDataForItem(el,rootElement) && !this.isDataComponentItem(el,rootElement);
        }) as Array<HTMLElement>;

        clickElements.forEach((element) => {
            const methodName = element.getAttribute('data-on-click');
            if (!methodName) return;
            const methodValueContext = context.resolveMethode(methodName);
            if(!methodValueContext) return;

            const existingListener = this.onClickMap.get(element);
            if (existingListener){
                // already has a listener , no need to add another
                return;
            };

            const eventListner : EventListener = (event)=>{
                    try {
                        const methode = methodValueContext!.value as Function;
                        const context = methodValueContext!.context;
                        methode.call(context , [event]);
                    } catch(err){
                        console.error(`Error calling ${methodName}`, err);
                    }
                }
                this.onClickMap.set(element , eventListner);
                element.addEventListener('click' ,eventListner)
        });
    }


    public unbind(){
        this.onClickMap.forEach((eventListener, element) => {
            element.removeEventListener('click', eventListener);
        });
        this.onClickMap.clear();
    }

};