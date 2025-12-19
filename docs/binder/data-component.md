

## 🏗️ Data-Component Directive: The Modular Engine

**Developer Documentation**

### Overview

The `DataComponentDirective` is the "Brain" of the framework's modularity. It transforms static HTML elements into dynamic, self-contained **Component Instances**. This allows for a hierarchical tree of components where data and logic are encapsulated within their own scope.

---

### 🚀 Key Features

#### 1. Recursive Tree Building

The directive automatically detects `data-component` tags and links them to their parent. This creates a **Parent-Child Relationship** that allows events and state to flow predictably through the application.

#### 2. The Global Registry Integration

It works seamlessly with a `ComponentsRegistry`. You simply register a class once, and you can use it anywhere in your HTML with a single attribute.

#### 3. Smart Re-rendering (The Change Detection Shield)

The directive is optimized for performance. If a component already exists on an element:

* It **does not** recreate the component (saving memory).
* It simply triggers a **Change Detection Cycle** on that specific child, ensuring the UI stays in sync without a full rebuild.

---

### 🛠 How it Works: The Lifecycle

| Phase | Action | Purpose |
| --- | --- | --- |
| **Discovery** | `queryAll("[data-component]")` | Finds all elements intended to be components, while carefully filtering out those already managed by loops or other components. |
| **Resolution** | `ComponentsRegistry.get()` | Looks up the Blueprint (Class) for the component based on the attribute value. |
| **Instantiation** | `new ComponentClass()` | Creates a fresh instance with its own internal State and Binder. |
| **Mounting** | `instance.mount(element)` | Injects the component's template and logic into the live DOM. |
| **Linking** | `__parentComponent` | Bridges the child to the parent to form the Framework Tree. |

---

### 🛡 The Protection Logic (Boundary Control)

To prevent "Directive Chaos," the component system follows strict boundary rules:

* **No Ancestor Conflicts:** It won't initialize a component if it's currently inside a `data-for` template that hasn't been cloned yet.
* **Self-Awareness:** It uses the `childComponentsMap` to track instances. If an element already has an instance, it prevents "double-binding," which is a common cause of memory leaks in custom frameworks.



### 💡 Summary for the Team

> "With the `DataComponentDirective`, our framework is now 'Component-First.' We can build complex UIs by nesting small, testable pieces of code, making the development process faster and the codebase much easier to maintain."
