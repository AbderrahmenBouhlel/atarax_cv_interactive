import BaseComponent from "./BaseComponent.js";
type BaseComponentConstructor = new (...args: any[]) => BaseComponent;
export default class ComponentsRegistry {
    private static instance;
    private registry;
    private constructor();
    static getInstance(): ComponentsRegistry;
    register(tag: string, componentClass: BaseComponentConstructor): void;
    get(tag: string): BaseComponentConstructor | undefined;
}
export {};
//# sourceMappingURL=ComponentsRegistry.d.ts.map