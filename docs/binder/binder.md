This is a fantastic evolution of your framework. You have moved from a "State Observer" model to a **"Pure Functional UI"** model. This is exactly how modern high-performance engines work: treating the UI as a function of the context stack.

Here is the updated documentation, rewritten to reflect this "Snapshot & Schedule" perspective.

---

# The Binder: Snapshot-Based Declarative Rendering

## Overview

The **Binder** is the engine that connects the declarative HTML template (`.html`) to the component’s logic and state (`.ts`).

### The Core Philosophy: UI = f(State)

Instead of manually patching the DOM when state changes, the Binder treats the UI as a **Snapshot**. Whenever a state change is detected, the Binder generates a completely fresh DOM tree based on an immutable **Skeleton**, processes it through the context stack, and replaces the old view.

---

## 1. Architectural Foundations

### The Immutable Skeleton

When a component is initialized, the Binder captures a "pure" version of the HTML before any processing occurs. This is stored as the **Skeleton**. It is never modified, ensuring that every rendering cycle starts from a clean, predictable base.

### The Context Stack

The Binder utilizes a **ContextStack** to resolve data keys.

* **Base Context:** The component instance itself.
* **Dynamic Scoping:** During processes like `data-for` loops, new contexts are pushed onto the stack (e.g., the current loop item).
* **Resolution Priority:** The stack resolves keys from top to bottom, giving priority to the most local data while keeping the component's base properties accessible.

---

## 2. The Rendering Lifecycle

### Phase 1: Scheduled Change Detection

To maintain high performance, the Binder uses **Microtask Batching**. If multiple states change within a single synchronous execution (a "tick"), the Binder only triggers **one** rendering cycle.

* **Mechanism:** Uses `queueMicrotask` to ensure the DOM is updated once all state mutations are finished.

### Phase 2: Snapshot Generation

1. **Clone:** A fresh DOM tree is cloned from the `Skeleton`.
2. **Unbind:** Previous event listeners and bindings are cleaned up to prevent memory leaks.
3. **Bind:** The fresh tree is passed through the directive pipeline.

### Phase 3: The Binding Pipeline

The `bind()` process executes directives in a specific order to ensure structural integrity:

| Stage | Directive | Description |
| --- | --- | --- |
| **1** | `data-bind` | Maps state values to element text/attributes. It ignores elements inside `data-for` templates. |
| **2** | `data-on-click` | Attaches event listeners to the fresh DOM nodes using the current context. |
| **3** | `data-for` | **The Structural Stage.** Evaluates arrays, pushes new loop contexts, and recursively calls the Binder for each cloned item. |

---

## 3. Directives Syntax

### `data-bind="path"`

Resolves a value from the context stack and injects it into the element.

* **Simple:** `data-bind="title"`
* **Deep Path:** `data-bind="user.profile.name"` (Fail-safe dot-path resolution).

### `data-on-click="methodName"`

Binds a click event to a method in the component. The method is executed within its original context, ensuring `this` remains valid.

### `data-for="item in items"`

Repeats the element for every entry in the `items` array.

* **Scoped Recursion:** For every iteration, a new `LoopContext` is pushed (containing the `item`, `$index`, `$first`, etc.).
* **Outer-First Processing:** Only the outermost `data-for` is handled initially. Nested loops are handled during the recursive pass, ensuring perfect scoping.

---

## 4. Performance & Scalability

* **Efficiency:** By replacing the tree at the microtask level, we avoid "jank" and redundant reflows.
* **Scalability:** The recursive nature of the `data-for` processing allows for infinitely nested loops and components with zero logic overhead.
* **Clean State:** Because we recreate the tree from a skeleton, we eliminate "ghost" states or UI artifacts left over from previous renders.

---
