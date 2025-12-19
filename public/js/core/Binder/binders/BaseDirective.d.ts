export default class BaseDirective {
    name: string;
    level: number;
    constructor(name: string, level: number);
    protected queryAll(root: HTMLElement, selector: string): HTMLElement[];
    noAncestorWith(element: HTMLElement, attribute: string): boolean;
    protected isDataForItem(element: HTMLElement): boolean;
}
//# sourceMappingURL=BaseDirective.d.ts.map