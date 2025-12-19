export default class StateArray<T> {
    private items;
    private subscribers;
    get value(): T[];
    constructor(initial?: T[]);
    subscribe(callback: () => void): void;
    unsubscribe(callback: () => void): void;
    private notify;
    push(item: T): void;
    remove(index: number): void;
    update(index: number, item: T): void;
    get(): T[];
}
//# sourceMappingURL=StateArray.d.ts.map