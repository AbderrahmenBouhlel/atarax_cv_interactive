

## 🚀 Data-For Directive: The "Gatekeeper" Architecture

**Developer Documentation**

### Overview

The `DataForDirective` is a powerful structural directive designed to handle dynamic list rendering. Unlike standard binders, it implements a **Gatekeeper Pattern** to solve the "Scope Leak" problem—ensuring that localized data (like an individual `experience-card`) is never accessed by the global change detection cycle out of context.

---

### 🛠 Core Architecture Principles

#### 1. The Blueprint Concept (Template Isolation)

The directive treats the original HTML element marked with `data-for` as a **Blueprint**.

* The original element is kept in the DOM as an anchor but is set to `hidden`.
* This prevents the browser from rendering the "raw" template while allowing us to clone it perfectly.

#### 2. The Gatekeeper Pattern (Lock & Key)

This is the most innovative part of the engine. To prevent the Global Binder from crashing when it encounters local variables (e.g., `exp.title`), we use a custom attribute called `data-for-item`.

* **Unlocked Phase:** During the creation of a clone, the directive removes the "lock," pushes the item into the `ContextStack`, and triggers a recursive bind.
* **Locked Phase:** Once bound, the attribute `data-for-item="true"` is applied.
* **The Shield:** All other directives (like `data-bind`) are programmed to ignore any element that is "Locked." This ensures that **only** the `DataForDirective` has the authority to update these elements. and ensure that the cloned elment cant be binded only inside its context 

---

### ⚙️ Technical Workflow

The directive follows a strict 5-step lifecycle whenever data changes:

| Step | Action | Description |
| --- | --- | --- |
| **1** | **Evaluation** | Parses the `item in items` expression and resolves the `StateArray` from the context stack. |
| **2** | **Cleanup** | Identifies previously rendered clones using the `activeElements` Map and removes them from the DOM to prevent memory leaks. |
| **3** | **Cloning** | Creates deep copies of the Blueprint. |
| **4** | **Scoped Binding** | **The Magic Moment:** It injects `$index`, `$first`, and `$last` into a new `LoopContext`, pushes it to the stack, and calls the Binder. |
| **5** | **Injection & Lock** | Inserts the finished element into the DOM and applies the `data-for-item` shield. |

---

### 💻 Code Breakdown

#### The "Authority" Map

```typescript
private activeElements: Map<HTMLElement, HTMLElement[]> = new Map();

```

We maintain a 1-to-1 relationship between the **Template** and its **Clones**. This allows the directive to perform surgical DOM updates without refreshing the entire page.

#### The Recursive Bind Cycle

```typescript
// Unlock for binding
clone.removeAttribute('data-for-item'); 
this.binder.contextStack.push(context);

this.binder.bind(clone); // clone elemnt bind evalutation start here (recursive)

this.binder.contextStack.pop();
// Lock to protect from global scan
clone.setAttribute('data-for-item', 'true'); 

```

---

### 🌟 Why This Scalable

* **Nested Loop Support:** By filtering top-level loops first, the directive naturally supports loops-within-loops.
* **Memory Management:** The `unbind()` method ensures that when a component is destroyed, all `StateArray` subscriptions are cancelled, preventing memory bloat.
* **Performance:** Uses `DocumentFragment` logic (implicitly through ordered insertion) and `hidden` toggles to minimize layout shifts during the cloning phase.

---

### 🎯 Conclusion

This implementation moves away from "dumb" string replacement and toward a **Reactive Virtual DOM** approach. It respects encapsulation, protects the global scope, and provides developers with a predictable way to handle complex arrays.

---
