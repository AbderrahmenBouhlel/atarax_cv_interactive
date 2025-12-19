import type BaseComponent from "../../Components/BaseComponent.js";


export type LoopContext = {
    [item:string]:any,
    $index:number,
    $first: boolean,
    $last: boolean 
}
type Context = NonNullable<BaseComponent | LoopContext | Record<string, any>>;



export type ValueWithContext<T> = {
    value: T,
    context: Context
}

export default class ContextStack{

    private stack: Context[] = []

    constructor(base:BaseComponent){
        this.stack.push(base)
    }

    push(context:Context){
        this.stack.push(context)
    }

    pop(){
        this.stack.pop()
    }

    private resolveFromStack(key:string):ValueWithContext<any> | undefined {
        for(let i = this.stack.length -1 ; i >=0; i--){
            const context = this.stack[i]
            if (!context) continue; // context is guaranteed to exist below
            if(key in context){
                return {
                    value: (context as any)[key],
                    context: context
                }
            }
        }
        return undefined
    }


    resolve(key:string): ValueWithContext<any> | undefined {
        const [firstKey, ...restKeys] = key.split('.');
        if (!firstKey) return undefined; // guard against empty key

        let currentValueWithContext:ValueWithContext<any>|undefined = this.resolveFromStack(firstKey);

        if (!currentValueWithContext){
            console.warn(`Key "${key}" not found in context stack`);
            return undefined;
        }

        if (restKeys.length === 0){
            return currentValueWithContext;
        }



        for (const nestedKey of restKeys) {
            if (currentValueWithContext.value && typeof currentValueWithContext.value === 'object' && nestedKey in currentValueWithContext.value) {
                currentValueWithContext = {
                    value: currentValueWithContext.value[nestedKey],
                    context: currentValueWithContext.value
                };
            } else {
                console.warn(`Key "${key}" not found in context stack`);
                return undefined;
            }
        }

        return currentValueWithContext;
    }


    resolveMethode(methodName:string):ValueWithContext<Function> {
        let methodValueContext = this.resolve(methodName);
        if (!methodValueContext){
            throw new Error(`Method "${methodName}" not found in context stack`);
        }
        if (typeof methodValueContext.value !== 'function'){
            throw new Error(`"${methodName}" is not a method`);
        }
        return methodValueContext;
    }
}