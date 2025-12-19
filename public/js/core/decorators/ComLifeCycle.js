export default function ComLifeCycle(config) {
    return function (constructor) {
        const EnhancedeClass = class extends constructor {
            constructor(...args) {
                super(...args);
                this.componentId = `${constructor.name.toLowerCase()}-${Math.random().toString(36).substr(2, 9)}`;
            }
            async mount(container) {
                if (!container) {
                    throw new Error(`container is required in mount method`);
                }
                // Load CSS (once)
                loadCSSOnce(config.css);
                // Load HTML
                const wrapper = await loadHTML(config.html, this.componentId);
                this.rootElement = wrapper;
                container.appendChild(this.rootElement);
                // Access binder directly - it's protected so accessible here
                this.binder.bind(this.rootElement);
            }
            async unmount() {
                this.binder.unbind();
                this.rootElement?.remove();
                this.rootElement = null; // Clear the reference
            }
        };
        return EnhancedeClass;
    };
}
function loadCSSOnce(href) {
    if (!document.querySelector(`link[href="${href}"]`)) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        document.head.appendChild(link);
    }
}
// load the html put in a wrapper div 
async function loadHTML(url, componentId) {
    // load the html content
    const html = await (await fetch(url)).text();
    // create the wwrapper div
    const wrapper = document.createElement("div");
    wrapper.id = componentId;
    wrapper.innerHTML = html;
    wrapper.className = `${componentId}-wrapper`;
    wrapper.style.position = 'relative'; // For proper positioning
    wrapper.innerHTML = html;
    return wrapper;
}
//# sourceMappingURL=ComLifeCycle.js.map