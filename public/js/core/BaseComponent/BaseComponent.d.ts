import Binder from "../Binder/Binder.js";
export default abstract class BaseComponent {
    protected binder: Binder;
    protected componentId: string;
    constructor();
    mount(container: HTMLElement): Promise<void>;
    unmount(): Promise<void>;
}
//# sourceMappingURL=BaseComponent.d.ts.map