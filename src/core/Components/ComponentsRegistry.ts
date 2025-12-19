


// a SINGLETON registry that holds all the components available in the system 
// with their tag 

import BaseComponent from "./BaseComponent.js";

type BaseComponentConstructor = new (...args:any[]) => BaseComponent;

export default class ComponentsRegistry {
    private static instance: ComponentsRegistry;
    private registry: Map<string, BaseComponentConstructor > = new Map();

    private constructor() {}

    public static getInstance(): ComponentsRegistry {
        if (!ComponentsRegistry.instance) {
            ComponentsRegistry.instance = new ComponentsRegistry();
        }
        return ComponentsRegistry.instance;
    }


    public register(tag: string, componentClass: BaseComponentConstructor): void {
        if(this.registry.has(tag)){
            throw new Error(`Component with tag ${tag} is already registered.`);
        }
        this.registry.set(tag, componentClass);
    }

    public get(tag: string): BaseComponentConstructor | undefined {
        return this.registry.get(tag);
    }
}