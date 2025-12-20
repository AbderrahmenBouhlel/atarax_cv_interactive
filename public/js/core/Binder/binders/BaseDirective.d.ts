export default class BaseDirective {
    name: string;
    level: number;
    constructor(name: string, level: number);
    protected noAncestorWith(element: HTMLElement, attribute: string, limit: HTMLElement): boolean;
    protected isDataForItem(element: HTMLElement, root: HTMLElement): boolean;
    protected isDataComponentItem(element: HTMLElement, root: HTMLElement): boolean;
    /**
     * PRO TRAVERSAL: Scans the subtree but stops at component/loop boundaries.
     */
    queryAllScoped(root: HTMLElement, selector: string): Array<HTMLElement>;
}
//# sourceMappingURL=BaseDirective.d.ts.map