
import ContextStack from "../../context/ContextStack.js";
import BaseDirective from "../BaseDirective.js";


export default class DataOnClickDirective extends BaseDirective {

    public onClickMap: Map<HTMLElement , EventListener> = new Map();

    public constructor(){
        super("on-click",2);
    }

    public bind(  rootElement:HTMLElement, context:ContextStack){

        const clickElements: Array<HTMLElement> = this.queryAll(rootElement,"[data-on-click]").filter((element) => {
            return !element.closest('[data-for]');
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