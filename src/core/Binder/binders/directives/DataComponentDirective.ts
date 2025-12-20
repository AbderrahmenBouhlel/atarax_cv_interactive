import type BaseComponent from "../../../Components/BaseComponent.js";
import ComponentsRegistry from "../../../Components/ComponentsRegistry.js";
import type Binder from "../../Binder.js";
import BaseDirective from "../BaseDirective.js";


export default class DataComponentDirective  extends BaseDirective{
    public binder:Binder ;

    public childComponentsMap: Map<HTMLElement, BaseComponent> = new Map();

    constructor(binder:Binder){
        super("component", 4);
        this.binder = binder;
    }


    async bind(rootElement:HTMLElement){
        const componentElments: Array<HTMLElement> = this.queryAllScoped(rootElement,"[data-component]")
            .filter(el => {
                return this.noAncestorWith(el, 'data-for' , rootElement) 
                        && this.noAncestorWith(el,'data-component',rootElement) 
                        && !this.isDataForItem(el , rootElement) 
                        && !el.hasAttribute('data-for');
            }) as Array<HTMLElement>;

        componentElments.forEach(async (element) => {
            // 1/ earase the data-for attibute if exists
            element.removeAttribute('data-for');
        
            if (this.childComponentsMap.has(element)) {
                let compoentInstance = this.childComponentsMap.get(element)!;
                compoentInstance.binder.schedularChangeDetection();
                return; // Component already created for this element
            }

            // 3/ get the comonent name
            const componentTag = element.getAttribute('data-component');
            if (!componentTag) return;
          

            // 4/ resolve the component from the global regisrty
            const ComponentClass = ComponentsRegistry.getInstance().get(componentTag);
            if (!ComponentClass) {
                console.error(`Component ${componentTag} not found in registry`);
                return;
            }

            // 5/ create the component instance
            const componentInstance: BaseComponent = new ComponentClass();

            // 6/ mount the component to the element
            componentInstance.mount(element);

            // 7/ update the attributes of the new component and the parent component
            const parentComponent = this.binder.component ;
            componentInstance.__parentComponent = parentComponent ;
            parentComponent.__childComponents.push(componentInstance);

            // 9/ keep track of the child components created by this directive
            this.childComponentsMap.set(element, componentInstance);

        });


    }

    unbind(){
        this.childComponentsMap.forEach((component, element) => {
            component.binder.unbind();
        })
    }
}