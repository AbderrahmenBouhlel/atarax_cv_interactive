export default function MountHtmlCss(config) {
    return function (target, propertyKey, descriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = async function (...args) {
            const container = args[0];
            if (!container) {
                throw new Error(`@MountHtmlCss expects the first argument to be a container`);
            }
            // 1. Load CSS (once)
            if (!document.querySelector(`link[href="${config.css}"]`)) {
                const link = document.createElement("link");
                link.rel = "stylesheet";
                link.href = config.css;
                document.head.appendChild(link);
            }
            // 2. Load HTML
            const html = await (await fetch(config.html)).text();
            container.innerHTML = html;
            // 3. Call original method
            return originalMethod.apply(this, args);
        };
        return descriptor;
    };
}
//# sourceMappingURL=MountHtmlCss.js.map