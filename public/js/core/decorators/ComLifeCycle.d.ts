import type BaseComponent from "../BaseComponent/BaseComponent.js";
type Constructor<T> = new (...args: any[]) => T;
export default function ComLifeCycle(config: {
    html: string;
    css: string;
}): <T extends Constructor<BaseComponent>>(constructor: T) => T;
export {};
//# sourceMappingURL=ComLifeCycle.d.ts.map