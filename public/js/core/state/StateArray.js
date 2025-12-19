export default class StateArray {
    items = [];
    subscribers = [];
    get value() {
        return this.items;
    }
    constructor(initial = []) {
        this.items = initial;
    }
    subscribe(callback) {
        this.subscribers.push(callback);
    }
    unsubscribe(callback) {
        this.subscribers = this.subscribers.filter(cb => cb !== callback);
    }
    notify() {
        this.subscribers.forEach(cb => cb());
    }
    push(item) {
        this.items.push(item);
        this.notify();
    }
    remove(index) {
        this.items.splice(index, 1);
        this.notify();
    }
    update(index, item) {
        this.items[index] = item;
        this.notify();
    }
    get() {
        return [...this.items]; // return a copy to avoid mutation
    }
}
//# sourceMappingURL=StateArray.js.map