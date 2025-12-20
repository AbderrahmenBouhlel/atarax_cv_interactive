---

# 🛡️ ATARAX: High-Performance Low-Level SPA Framework

### **Developed from Scratch by Team ATARAX**

* **Abderrahmane Bouhlel**
* **Mohamed Amine Dardouri**
* **Mouaffac Chouibi**

---

## 🚀 Vision & Philosophy

**ATARAX** is a lightweight, Single-Page Application (SPA) framework built with **zero external dependencies** and **no existing build tools** (like Webpack or Vite). We have implemented every layer of the modern web stack from the ground up to demonstrate deep mastery of JavaScript internals, DOM manipulation, and architectural design patterns.

> **Note to Professor:** Everything you see—from the Reactive Binder to the Custom Build Pipeline—was developed at the lowest level using Vanilla TypeScript and Node.js.

---

## 🛠️ Quick Start (Launch Instructions)

To experience the framework in your local environment, follow these three simple commands:

1. **Install Dependencies:** `npm install`
2. **Build the Project:** `npm run build` (This triggers our custom internal build scripts)
3. **Launch:** `npm start`

The application will be served, and the build pipeline will have transformed the `src` files into a browser-ready `public` distribution.

---

## 📂 Project Architecture & Documentation

Detailed technical specifications for every subsystem can be found in the `/docs` folder at the root of the project:

### 1. 🧬 The Binder & Directives (`/docs/binder`)

The **Binder** is the heart of the reactivity system. It orchestrates "Change Detection" and manages the lifecycle of all directives.

* **`data-bind`**: Handles scoped reactive synchronization using a custom Dot-Path resolution algorithm.
* **`data-for`**: Implements the "Gatekeeper Pattern" for secure, high-performance list rendering.
* **Terminal Nodes**: Advanced logic that ensures parent binders do not leak into child component scopes.

### 2. 🎨 Lifecycle & Decorators (`/docs/decorator/classDecorator.md`)

We utilize the **Class Factory Pattern** via TypeScript decorators to abstract component complexity.

* **`@CmpLifeCycle`**: Automates asynchronous HTML/CSS loading, unique ID generation, and recursive "Leaf-to-Root" unmounting to prevent memory leaks.

### 3. 🚦 Navigation & Routing (`/docs/router`)

An Angular-inspired **Stateful Router** that manages component instances.

* **Instance Caching**: Keeps components "warm" in memory for near-instant navigation.
* **Scoped Routing**: Ensures that as the URL changes, only the necessary sub-trees of the DOM are updated.

### 4. 🏗️ Build Orchestration (`/docs/scripts`)

Our custom build pipeline written in Node.js.

* **Asset Collocation**: Automatically scans `src/pages` and maps assets to the `public` directory.
* **Namespace Security**: Enforces global component uniqueness at build-time to prevent runtime collisions.

---

## 🎓 Why ATARAX?

Instead of relying on the "magic" of modern frameworks, we chose to build the magic ourselves.

* **Direct DOM Management**: We don't use a Virtual DOM; we use a **Reactive Scoped DOM** approach.
* **Custom Tooling**: Our builders handle file I/O and asset management without third-party bundlers.
* **Memory Integrity**: Manual cleanup of every event listener and observer ensures the app remains fast indefinitely.

---
