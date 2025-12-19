// a SINGLETON registry that holds all the components available in the system 
// with their tag 
import BaseComponent from "./BaseComponent.js";
export default class ComponentsRegistry {
    static instance;
    registry = new Map();
    constructor() { }
    static getInstance() {
        if (!ComponentsRegistry.instance) {
            ComponentsRegistry.instance = new ComponentsRegistry();
        }
        return ComponentsRegistry.instance;
    }
    register(tag, componentClass) {
        if (this.registry.has(tag)) {
            throw new Error(`Component with tag ${tag} is already registered.`);
        }
        this.registry.set(tag, componentClass);
    }
    get(tag) {
        return this.registry.get(tag);
    }
}
//# sourceMappingURL=ComponentsRegistry.js.map