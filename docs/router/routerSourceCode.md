

The **ATRAX Router** is the **central controller of SPA navigation**. It decides which component to display inside a container and handles cleanup automatically.

Think of it like a **traffic controller**:

* Only one router exists (**singleton**)
* It keeps track of the current page/component
* It responds to both **programmatic navigation** and **browser back/forward buttons**

---


## 3. Router Source Code Explained (Simplified)

```ts
export default class Router {
    static instance: Router | null = null; // Singleton
    static globalRoutes: Route[] = [];     // Stores all routes

    outlet!: HTMLElement;                  // Container in the DOM
    currentInstance: BaseComponent | null = null; // Currently rendered component
    routes: Route[] = [];                 // Routes for this instance
    currentRoute: CurrentRoute | null = null;

    constructor(outlet: HTMLElement) {
        if (Router.instance) {
            console.warn("Router already instantiated.");
            return;
        }

        this.outlet = outlet;
        this.routes = Router.globalRoutes;
        Router.instance = this;

        // Listen for browser back/forward events
        window.addEventListener('popstate', () => {
            this.navigateTo(window.location.pathname);
        });

        // Navigate to current path on startup
        const initialPath = window.location.pathname || '/';
        this.navigateTo(initialPath);
    }
}
```

### Explanation in Simple Words:

1. **Singleton:** Only one router can exist. Any additional attempt logs a warning.
2. **Outlet:** Stores the HTML element where pages will render.
3. **Routes:** Uses the globally registered routes (`routes.ts`).
4. **popstate Listener:** Handles back/forward browser buttons automatically.
5. **Initial Navigation:** Loads the page that matches the current URL when the app starts.

---

### Step 4: Navigate Programmatically

```ts
Router.getInstance().navigateTo("/contact");
Router.getInstance().navigateTo("/");
Router.getInstance().navigateTo("/experience");
```

* `getInstance()` → returns the singleton router
* `navigateTo(path)` → clears the current component and mounts the new one

---

### Step 5: How Navigation Works Internally

```ts
navigateTo(path: string) {
    const route = this.routes.find(r => r.path === path);
    if (!route) return console.error(`Route for path ${path} not found`);

    if (this.currentInstance) {
        this.currentInstance.unmount(); // Clean up previous component
    }

    this.currentInstance = new route.component(); // Create new component
    this.currentInstance.mount(this.outlet);       // Render in outlet

    window.history.pushState({}, '', path); // Update browser URL
}
```

**Simple Explanation:**

1. Find the route by `path`.
2. If a component is already displayed, **unmount it** to free memory.
3. **Instantiate the new component** and mount it inside the outlet.
4. Update the **browser URL** without reloading the page.
