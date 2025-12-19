import type BaseComponent from "../Components/BaseComponent.js";
export default function CmpLifeCycle(config: {
    html: string;
    css: string;
    tag?: string;
}): <T extends new (...args: any[]) => BaseComponent>(Ctor: T) => T;
//# sourceMappingURL=CmpLifeCycle.d.ts.map