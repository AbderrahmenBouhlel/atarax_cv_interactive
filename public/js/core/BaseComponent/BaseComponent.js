import Binder from "../Binder/Binder.js";
export default class BaseComponent {
    binder;
    componentId = `com-${Math.random().toString(36).substr(2, 9)}`;
    constructor() {
        this.binder = new Binder(this);
    }
    async mount(container) {
        throw new Error('mount method must be implemented by decorator or subclass');
    }
    async unmount() {
        throw new Error('unmount method must be implemented by decorator or subclass');
    }
}
//# sourceMappingURL=BaseComponent.js.map