
import type BaseComponent from "../Components/BaseComponent.js";
import ComponentsRegistry from "../Components/ComponentsRegistry.js";



type Constructor<T> = new (...args: any[]) => T;


export default function CmpLifeCycle(config: { 
    html: string,
    css: string ,
    tag?: string
}) 

{
    return function<T extends new (...args:any[]) => BaseComponent >(Ctor: T) {
        const EnhancedeClass =  class extends Ctor {
            static tag = config.tag || '';
    
            constructor(...args: any[]) {
                super(...args);
                this.componentId = `${EnhancedeClass.tag}-${Math.random().toString(36).substr(2, 9)}`;
            }

            async mount(container: HTMLElement): Promise<void> {
                if (!container) {
                    throw new Error(`container is required in mount method`);
                }
                // Load CSS (once)
                loadCSSOnce(config.css);
                // Load HTML
                const wrapper = await loadHTML(config.html, this.componentId!);

                container.appendChild(wrapper);
                this.container = container;
                this.wrapper = wrapper;
                this.binder.initialize(wrapper);
            }
            
            async unmount(): Promise<void> {
                // 1. RECURSIVE STEP: Tell all children to shut down first
                // We go from Leaf to Root
                if (this.__childComponents.length > 0) {
                    for (const child of this.__childComponents) {
                        await child.unmount(); 
                    }
                }

                // 2. CLEANUP STEP: Component-specific cleanup
                // This is where your Binder stops watching state
                this.binder.unbind();

                // 3. DOM STEP: Remove the wrapper from the document
                if (this.container && this.container.contains(this.wrapper)) {
                    this.container.removeChild(this.wrapper!);
                }

                // 4. Clear references to prevent memory leaks
                this.__childComponents = [];
            }
        };

        // if the cofig has a tag , the component is registred and can be used as nested component
        if (EnhancedeClass.tag) {
            ComponentsRegistry.getInstance().register(EnhancedeClass.tag, EnhancedeClass);
        }

        return EnhancedeClass as T;
    };
}


function loadCSSOnce(href: string): void {
    if (!document.querySelector(`link[href="${href}"]`)) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        document.head.appendChild(link);
    }
}

// load the html put in a wrapper div 
async function loadHTML(url: string, componentId: string): Promise<HTMLElement> {
    const response = await fetch(url);
    const html = await response.text();

    const wrapper = document.createElement("div");
    wrapper.id = componentId;
    wrapper.className = `${componentId}-wrapper`;
    wrapper.classList.add('component-wrapper');
    
    // Just set it once
    wrapper.innerHTML = html; 

    return wrapper;
}