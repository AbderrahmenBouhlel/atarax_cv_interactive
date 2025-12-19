export default class ContextStack {
    stack = [];
    constructor(base) {
        this.stack.push(base);
    }
    push(context) {
        this.stack.push(context);
    }
    pop() {
        this.stack.pop();
    }
    resolveFromStack(key) {
        for (let i = this.stack.length - 1; i >= 0; i--) {
            const context = this.stack[i];
            if (!context)
                continue; // context is guaranteed to exist below
            if (key in context) {
                return {
                    value: context[key],
                    context: context
                };
            }
        }
        return undefined;
    }
    resolve(key) {
        const [firstKey, ...restKeys] = key.split('.');
        if (!firstKey)
            return undefined; // guard against empty key
        let currentValueWithContext = this.resolveFromStack(firstKey);
        if (!currentValueWithContext) {
            console.warn(`Key "${key}" not found in context stack`);
            return undefined;
        }
        if (restKeys.length === 0) {
            return currentValueWithContext;
        }
        for (const nestedKey of restKeys) {
            if (currentValueWithContext.value && typeof currentValueWithContext.value === 'object' && nestedKey in currentValueWithContext.value) {
                currentValueWithContext = {
                    value: currentValueWithContext.value[nestedKey],
                    context: currentValueWithContext.value
                };
            }
            else {
                console.warn(`Key "${key}" not found in context stack`);
                return undefined;
            }
        }
        return currentValueWithContext;
    }
    resolveMethode(methodName) {
        let methodValueContext = this.resolve(methodName);
        if (!methodValueContext) {
            throw new Error(`Method "${methodName}" not found in context stack`);
        }
        if (typeof methodValueContext.value !== 'function') {
            throw new Error(`"${methodName}" is not a method`);
        }
        return methodValueContext;
    }
}
//# sourceMappingURL=ContextStack.js.map