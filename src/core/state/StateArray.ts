


export default class StateArray<T> {
    private items: T[] = [];
    private subscribers: (() => void)[] = [];

    get value(){
        return this.items;
    }
    constructor(initial: T[] = []) {
        this.items = initial;
    }

    subscribe(callback: () => void) {
        this.subscribers.push(callback);
    }

    unsubscribe(callback: () => void) {
        this.subscribers = this.subscribers.filter(cb => cb !== callback);
    }

    private notify() {
        this.subscribers.forEach(cb => cb());
    }

    push(item: T) {
        this.items.push(item);
        this.notify();
    }

    remove(index: number) {
        this.items.splice(index, 1);
        this.notify();
    }

    update(index: number, item: T) {
        this.items[index] = item;
        this.notify();
    }

    get() {
        return [...this.items]; // return a copy to avoid mutation
    }
}