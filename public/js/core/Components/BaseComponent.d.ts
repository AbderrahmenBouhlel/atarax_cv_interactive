import Binder from "../Binder/Binder.js";
export default abstract class BaseComponent {
    binder: Binder;
    componentId: string | undefined;
    container: HTMLElement | null;
    wrapper: HTMLElement | null;
    __parentComponent: BaseComponent | null;
    __childComponents: BaseComponent[];
    constructor();
    mount(container: HTMLElement): Promise<void>;
    unmount(): Promise<void>;
    getRootElement(): HTMLElement | null;
}
//# sourceMappingURL=BaseComponent.d.ts.map