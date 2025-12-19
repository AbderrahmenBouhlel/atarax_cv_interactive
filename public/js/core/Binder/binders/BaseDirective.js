export default class BaseDirective {
    name;
    level;
    constructor(name, level) {
        this.name = name;
        this.level = level;
    }
    queryAll(root, selector) {
        const elements = [];
        // Include root element if it matches
        if (root.matches(selector)) {
            elements.push(root);
        }
        // Include all descendants
        elements.push(...Array.from(root.querySelectorAll(selector)));
        return elements;
    }
    // true only if the element is the outermost element with the given attribute
    noAncestorWith(element, attribute) {
        return !element.parentElement?.closest(`[${attribute}]`);
    }
    isDataForItem(element) {
        // 2. Is it a locked clone? (Check self and ancestors)
        if (element.closest('[data-for-item]')) {
            return true;
        }
        return false;
    }
}
//# sourceMappingURL=BaseDirective.js.map