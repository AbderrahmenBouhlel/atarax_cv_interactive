
type Subscriber<T> = (value: T) => void;



// susbcriber are treated by reference to be able to unsubscribe them later
export default class State<T> {
    private value: T ;
    private subscribers:  Array<(value: T) => void> = [];

    constructor(initialValue: T) {
        this.value = initialValue;
    }


    get(): T {
        return this.value;
    }


    set(newValue: T): void {
        this.value = newValue;
        this.subscribers.forEach(sub => sub(newValue));
    }


    subscribe(callBack: Subscriber<T> ) {
        this.subscribers.push(callBack);
        return () => { this.unsubscribe(callBack) };
    }


    unsubscribe(subs: Subscriber<T>): void {
        this.subscribers = this.subscribers.filter(sub => sub !== subs);
    }
}