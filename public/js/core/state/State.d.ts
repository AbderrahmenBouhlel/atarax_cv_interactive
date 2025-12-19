type Subscriber<T> = (value: T) => void;
export default class State<T> {
    private value;
    private subscribers;
    constructor(initialValue: T);
    get(): T;
    set(newValue: T): void;
    subscribe(callBack: Subscriber<T>): () => void;
    unsubscribe(subs: Subscriber<T>): void;
}
export {};
//# sourceMappingURL=State.d.ts.map