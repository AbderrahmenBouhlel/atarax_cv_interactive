

export default class BaseDirective {
    name: string;
    level: number;

    constructor(name: string, level: number) {
        this.name = name;
        this.level = level;
    }


    protected queryAll(root: HTMLElement, selector: string): HTMLElement[] {
        const elements: HTMLElement[] = [];

        // Include root element if it matches
        if (root.matches(selector)) {
            elements.push(root);
        }

        // Include all descendants
        elements.push(...Array.from(root.querySelectorAll(selector)) as HTMLElement[]);

        return elements;
    }

    // true only if the element is the outermost element with the given attribute
    public noAncestorWith(element: HTMLElement , attribute:string) : boolean{
        return !element.parentElement?.closest(`[${attribute}]`);
    }


    
    protected isDataForItem(element: HTMLElement): boolean {
        // 2. Is it a locked clone? (Check self and ancestors)
        if (element.closest('[data-for-item]')) {
            return true;
        }

        return false;
    }

}