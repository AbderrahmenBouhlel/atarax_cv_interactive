import Binder from "../Binder/Binder.js";
export default class BaseComponent {
    binder;
    componentId;
    container = null;
    wrapper = null;
    __parentComponent = null;
    __childComponents = [];
    constructor() {
        this.binder = new Binder(this);
    }
    async mount(container) {
        throw new Error('mount method must be implemented by decorator or subclass');
    }
    async unmount() {
        throw new Error('unmount method must be implemented by decorator or subclass');
    }
    getRootElement() {
        return this.binder ? this.binder.rootElement : null;
    }
}
//# sourceMappingURL=BaseComponent.js.map