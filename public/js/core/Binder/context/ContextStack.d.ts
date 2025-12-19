import type BaseComponent from "../../Components/BaseComponent.js";
export type LoopContext = {
    [item: string]: any;
    $index: number;
    $first: boolean;
    $last: boolean;
};
type Context = NonNullable<BaseComponent | LoopContext | Record<string, any>>;
export type ValueWithContext<T> = {
    value: T;
    context: Context;
};
export default class ContextStack {
    private stack;
    constructor(base: BaseComponent);
    push(context: Context): void;
    pop(): void;
    private resolveFromStack;
    resolve(key: string): ValueWithContext<any> | undefined;
    resolveMethode(methodName: string): ValueWithContext<Function>;
}
export {};
//# sourceMappingURL=ContextStack.d.ts.map