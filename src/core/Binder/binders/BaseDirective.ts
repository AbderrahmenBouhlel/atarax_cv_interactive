

export default class BaseDirective {
    name: string;
    level: number;

    constructor(name: string, level: number) {
        this.name = name;
        this.level = level;
    }


    // scoped to the root element 
    // true only if the element is the outermost element with the given attribute
    // This remains useful for specific edge-case checks
    protected noAncestorWith(element: HTMLElement, attribute: string, limit: HTMLElement): boolean {
        let parent = element.parentElement;
        while (parent && parent !== limit) {
            if (parent.hasAttribute(attribute)) return false;
            parent = parent.parentElement;
        }
        return true;
    }

    
    // this check if the element is inside a data-for-item container up to the limit element
    // scoped to the root element -> isolated subTree
    protected isDataForItem(element: HTMLElement, root:HTMLElement): boolean {
        let parent = element.parentElement;
        // 1. Is it a locked clone? (Check self and ancestors)
        while (parent && parent !== root) {
            if (parent.hasAttribute('data-for-item')) return true;
            parent = parent.parentElement;
        }
        if (element.hasAttribute('data-for-item')) {
            return true;
        }

        return false;
    }


    // check if an element is inside a data-component container up to the root 
    // scoped to the root element 
    // the root elment represent the root of isolated subTree
    // each component subtree is isolated from its parent component subtree
    protected isDataComponentItem(element: HTMLElement , root:HTMLElement): boolean {
        if (element.hasAttribute('data-component')) {
            return true;
        }

        let parent = element.parentElement;
        // 1. Is it a locked clone? (Check self and ancestors)
        while (parent && parent !== root) {
            if (parent.hasAttribute('data-component')) return true;
            parent = parent.parentElement;
        }
        return false;
    }



    /**
     * PRO TRAVERSAL: Scans the subtree but stops at component/loop boundaries.
     */
    queryAllScoped(root: HTMLElement, selector: string): Array<HTMLElement> {
        const results: Array<HTMLElement> = [];

        const traverse = (node: HTMLElement) => {
            // 1. If this node matches our selector, add it
            if (node !== root && node.matches(selector)) {
                results.push(node);
            }

            // 2. THE BOUNDARY CHECK (Optimization & Security)
            // If we hit a nested component or a loop template, we STOP recursing.
            // We bind the "shell" (to pass props/init), but we don't look inside.
            if (node !== root && (node.hasAttribute('data-component') || node.hasAttribute('data-for'))) {
                return; 
            }

            // 3. Continue to children
            Array.from(node.children).forEach(child => traverse(child as HTMLElement));
        }

        traverse(root);

        if (root.matches(selector)) {
            results.unshift(root);
        }
        return results;
    }

}