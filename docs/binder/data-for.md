
---

## 🚀 Data-For Directive: The "Gatekeeper" Architecture

**Developer Documentation**

### Overview

The `DataForDirective` is the structural engine of the framework. It implements a **Sovereign Scoping Model** using the **Gatekeeper Pattern**. It ensures that localized data (e.g., an individual `item` in a list) is strictly encapsulated, preventing "Context Pollution" where the global binder might attempt to resolve local variables without the proper stack frame.

---

### 🛠 Core Architecture Principles

#### 1. The Blueprint Concept (Template Isolation)

The directive treats the original HTML element marked with `data-for` as a **Blueprint**.

* **Anchor Status:** The original element remains in the DOM as a reference point but is set to `hidden`.
* **Surgical Precision:** By keeping the blueprint in place, the directive knows exactly where to "anchor" its clones using `insertBefore`, maintaining DOM order without expensive re-renders of the entire parent container.

#### 2. The Gatekeeper Pattern (Lock & Key)

To solve the race condition between global scans and local data, we use the `data-for-item` attribute as a **Security Shield**.

* **The Handshake:** During the rendering phase, the directive "unlocks" the clone, pushes the `LoopContext` onto the stack, and triggers a recursive `bind`.
* **Terminal Sovereignty:** Once bound, the clone is marked with `data-for-item="true"`. Because of the **Scoped Query** logic in the `BaseDirective`, the parent binder will see this as a "Terminal Node" and stop scanning, leaving the management of that element entirely to the loop's logic.

---

### ⚙️ Technical Workflow

The directive follows a strict lifecycle to ensure DOM and State synchronization:

| Step | Action | Description |
| --- | --- | --- |
| **1** | **Scoped Filtering** | Uses `queryAllScoped` to find loops that belong *only* to the current binder, respecting component boundaries. |
| **2** | **Evaluation** | Regex-parses `item in items` and resolves the `StateArray` from the `ContextStack`. |
| **3** | **Cleanup** | Identifies and removes previously rendered clones via the `activeElements` Map to prevent memory leaks. |
| **4** | **Reverse Rendering** | Clones the blueprint and inserts items in reverse order. This maintains correct DOM index positioning while utilizing `nextSibling`. |
| **5** | **Contextual Handshake** | Injects `$index`, `$first`, and `$last` into the stack, binds the clone, and then pops the stack to keep it clean. |

---

### 💻 Key Logic Highlights

#### The "Authority" Map

```typescript
private activeElements: Map<HTMLElement, HTMLElement[]> = new Map();

```

We maintain a 1-to-1 relationship between the **Template** and its **Clones**. This allows the directive to perform surgical DOM updates—clearing only the relevant clones when that specific array changes, without affecting other parts of the UI.

#### The Secure Bind Cycle

```typescript
// 1. Unlock: Allow the binder to see inside for this micro-moment
clone.removeAttribute('data-for-item'); 

// 2. Context Injection: Provide the 'Key' to the data
this.binder.contextStack.push(context);

// 3. Recursive Bind: The element processes its own data-binds using the new context
this.binder.bind(clone); 

// 4. Cleanup & Lock: Remove the context and shield the element from outside binders
this.binder.contextStack.pop();
clone.setAttribute('data-for-item', 'true'); 

```

---

### 🌟 Why This is Pro-Grade

* **Memory Safety:** The `unbind()` method explicitly unsubscribes from `StateArray` events, preventing "ghost" updates after a component is removed.
* **Scope Isolation:** It prevents the "Variable Not Found" errors common in simpler frameworks by ensuring local loop variables only exist in the stack during the specific binding of that specific clone.
* **Boundary Respect:** Integrated with the framework's `queryAllScoped` logic, it naturally supports **Nested Loops** and **Component-in-Loop** patterns without any extra configuration.

---

### 🎯 Conclusion

The `DataForDirective` transforms the DOM into a reactive template engine. By combining **Context Stacking** with **Attribute Locking**, it creates a "Private Universe" for every list item, ensuring high performance and strict data integrity.

---
