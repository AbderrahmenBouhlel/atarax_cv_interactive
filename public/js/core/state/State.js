// susbcriber are treated by reference to be able to unsubscribe them later
export default class State {
    value;
    subscribers = [];
    constructor(initialValue) {
        this.value = initialValue;
    }
    get() {
        return this.value;
    }
    set(newValue) {
        this.value = newValue;
        this.subscribers.forEach(sub => sub(newValue));
    }
    subscribe(callBack) {
        this.subscribers.push(callBack);
        return () => { this.unsubscribe(callBack); };
    }
    unsubscribe(subs) {
        this.subscribers = this.subscribers.filter(sub => sub !== subs);
    }
}
//# sourceMappingURL=State.js.map