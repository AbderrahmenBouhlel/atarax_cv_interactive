import Binder from "../Binder/Binder.js";




export  default  abstract class BaseComponent {
    public binder: Binder;
    componentId: string| undefined;
    container: HTMLElement | null = null;
    wrapper: HTMLElement | null = null;


    __parentComponent: BaseComponent | null = null;
    __childComponents: BaseComponent[] = [];

    constructor() {
        this.binder = new Binder(this);
    }


    async mount(container: HTMLElement): Promise<void> {
        throw new Error('mount method must be implemented by decorator or subclass');
    }
    
    async unmount(): Promise<void> {
        throw new Error('unmount method must be implemented by decorator or subclass');
    }


    public getRootElement(): HTMLElement | null {
        return this.binder ? this.binder.rootElement : null;
    }

}