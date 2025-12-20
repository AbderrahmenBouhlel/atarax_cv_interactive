Absolutely. Here’s a polished, structured documentation based on what you wrote, rewritten for clarity, grammar, and professional readability. I’ve kept it precise, easy to understand, and focused on explaining **how the router works within your ATRAX framework**.

---

# ATRAX Framework — Router Documentation

**Status:** Functional (unstable, future versions will improve stability)
**Team:** Atarax

---

## Overview

The ATRAX Router is the **central navigation and traffic controller** of the framework. It allows developers to build **single-page applications (SPA)** with dynamic component rendering, clean transitions, and proper lifecycle management.

Once initialized, the router handles **all route changes**, **component instantiation**, and **automatic cleanup** of previous components to prevent memory leaks.

---

## Key Features

* **Singleton Design:** Only one instance of the router exists at any time. If a developer tries to initialize it again, a warning is issued, and the original instance remains active.
* **Automatic Component Lifecycle Management:** When navigating to a new route, the router automatically:

  * Unmounts the current component
  * Cleans up child components recursively
  * Instantiates and mounts the new component
* **Browser Integration:** Updates the browser URL using the History API and supports `popstate` events for back/forward navigation.
* **Simple Developer API:** Developers can navigate programmatically using `Router.getInstance().navigateTo(path)`.

---

## How to Use

### 1. Add a Router Launch Point

The router requires a **single outlet** in the DOM to render pages. Place it in a central layout (e.g., a main layout) to ensure proper SPA behavior:

```html
<div data-router-view class="component-container"></div>
```

The `data-router-view` attribute signals the framework to **initialize the router** in that container.

---

### 2. Define Routes

Routes are defined in `routes.ts`, which is automatically included in the project skeleton. Developers simply populate the array with **path-component mappings**:

```ts
import type { Route } from "./core/Router/Router.js";
import HomePage from "./pages/home/home.js";
import ExperiencePage from "./pages/experience/experience.js";
import ContactPage from "./pages/contact/contact.js";

const routes: Route[] = [
  { path: "/", component: HomePage },
  { path: "/experience", component: ExperiencePage },
  { path: "/contact", component: ContactPage }
];

export default routes;
```

> **Note:** `routes.ts` is included by default when a new ATRAX project is created. The developer only needs to populate it.

---

### 3. Initialize the Router

In your entry point (`main.ts`), register the routes **before mounting any components**:

```ts
import routes from "./routes.js";
import MainLayout from "./pages/MainLayout/mainLayout.js";
import Router from "./core/Router/Router.js";

Router.registerRoutes(routes);

const mainLayout = new MainLayout();
const app = document.getElementById('app');

await mainLayout.mount(app!);
```

* `Router.registerRoutes(routes)` feeds user-defined routes into the router before initialization.
* The router automatically navigates to the **current URL** (`window.location.pathname`) on startup. If the URL is empty, it defaults to `/`.

---

### 4. Navigating Programmatically

Developers can navigate to any route at any time using the singleton router:

```ts
Router.getInstance().navigateTo("/experience");
Router.getInstance().navigateTo("/contact");
Router.getInstance().navigateTo("/");
```

---

### 5. Template Binding

ATRAX integrates the router with component event bindings. For example, inside `MainLayout`:

```html
<div class="layout-nav__links" data-if="extendSideBar">
    <a class="layout-nav__link" data-on-click="navigateToHome">About Me</a>
    <a class="layout-nav__link" data-on-click="navigateToExperience">Experiences</a>
    <a class="layout-nav__link" data-on-click="navigateToContact">Contact</a>
</div>
```

The bound methods in `MainLayout`:

```ts
navigateToHome([event]: [Event]): void {
    event.preventDefault();
    Router.getInstance().navigateTo("/");
}

navigateToExperience([event]: [Event]): void {
    event.preventDefault();
    Router.getInstance().navigateTo("/experience");
}

navigateToContact([event]: [Event]): void {
    event.preventDefault();
    Router.getInstance().navigateTo("/contact");
}
```

> The router handles **component replacement** and **cleanup**, ensuring no memory leaks.

---

## How It Works

1. **Singleton Instance:** The router ensures only one instance exists. Any attempt to create another instance logs a warning.
2. **Outlet Management:** The router keeps a reference to the container defined by `data-router-view`.
3. **Current Instance Tracking:** The currently rendered component is stored in `currentInstance`. When navigating:

   * `currentInstance.unmount()` is called
   * Outlet is cleared
   * New component is instantiated and mounted
4. **Browser History:** `window.history.pushState` updates the URL without reloading the page. Back/forward buttons are supported via `popstate` event listeners.
5. **Dynamic Routes:** Developers populate `routes.ts`. The router reads these routes automatically on initialization.
6. **Lifecycle Integration:** The router works seamlessly with ATRAX’s **Binder system**:

   * Finds `data-router-view` in the DOM
   * Instantiates the router
   * Mounts components while maintaining correct **context** and **bindings**

---

## Example: Full Flow

1. Developer opens the app.
2. ATRAX binder finds `data-router-view` and initializes the singleton `Router`.
3. Router reads `routes.ts` and performs initial navigation based on `window.location.pathname`.
4. User clicks a navigation link:

   * Router receives `navigateTo("/contact")`
   * Current page component unmounts and cleans up bindings
   * `ContactPage` is instantiated and mounted
   * URL updates to `/contact`

This **ensures smooth SPA navigation** and automatic lifecycle handling.

---

## Notes

* The router is **currently functional but not fully stable**; future versions will improve performance and add features like:

  * Route parameters
  * Nested routes
  * Lazy loading components
* Developers should place `data-router-view` in a main layout or central container to avoid unexpected behavior.

---

This design allows ATRAX to manage navigation **automatically**, while keeping the API **simple and declarative** for developers.

---

