
---

## 🔗 Data-Bind Directive: Scoped Reactive Synchronization

**Developer Documentation**

### Overview

The `DataBindDirective` is the primary tool for injecting data into the DOM. It performs a **One-Way Reactive Bind**, ensuring that whenever a `State` variable in the component changes, the corresponding HTML element updates automatically.

It is designed with **Boundary Awareness**, meaning it respects the "Sovereign Scopes" of child components and loop containers.

---

### 🧠 The Core Engine: Dot-Path Resolution

To handle complex data structures like `user.profile.settings.theme`, the directive utilizes a **Safe Path Traversal** algorithm.

#### The Algorithm (Fail-Safe Context Traversal)

1. **Tokenization:** The binding key (e.g., `"user.name"`) is split into segments by the `.` delimiter.
2. **Context Resolution:** The first segment (`user`) is looked up in the `ContextStack`. This is **Scope-Ready**: it checks if `user` exists in a local loop context first, then moves up to the component instance.
3. **Iterative Deepening:** The engine traverses the object tree segment by segment.
4. **Safety Gate:** If any segment in the chain is `null` or `undefined`, the algorithm aborts immediately and returns `undefined` instead of throwing a runtime error.

---

### 🛡️ Sovereign Scoping & Filtering

To prevent "Directive Collisions," the `DataBind` directive follows strict filtering rules. It will **ignore** any element that:

* Has a `data-for` attribute (handled by `DataForDirective`).
* Is inside a `data-for-item` container (handled by its specific loop context).
* Is inside a `data-component` (handled by that component's private binder).

This ensures that the parent binder never accidentally overwrites data that belongs to a child component or a loop item.

---

### ⚙️ Technical Workflow

| Step | Action | Logic |
| --- | --- | --- |
| **1** | **Query** | Uses `queryAllScoped` to find elements within the current component's "universe." |
| **2** | **Resolve** | Invokes the `ContextStack` to find the variable's current value (Safe-Path). |
| **3** | **Subscription** | If the value is an instance of `State`, the element subscribes to changes. |
| **4** | **Scheduled Update** | When `State` triggers, the directive notifies the `Binder` to schedule a change detection tick. |
| **5** | **Rendering** | The element's `textContent` is updated with the string representation of the value. |

---

### 💻 Key Logic Highlights

#### The Subscription Guard

We use an `onBindMap` to track active subscriptions. This prevents "Double Binding" where the same element might be processed multiple times.

```typescript
if (value instanceof State) {
    const callBack = () => this.binder.schedularChangeDetection();
    value.subscribe(callBack);
    
    this.onBindMap.set(element, { state: value, callBack });
    element.textContent = String(value.get());
}

```

#### Memory Management

To prevent memory leaks (zombie subscriptions), the `unBind()` method iterates through the `onBindMap` and explicitly unsubscribes every element from its state before the component is destroyed.

---

### 🌟 Characteristics

* **Deterministic:** The same path in the same context always yields the same UI result.
* **Fail-Safe:** No `Cannot read property 'x' of undefined` errors. If the path is broken, the UI remains stable.
* **Context-Aware:** It naturally understands if it is inside a loop (local variables) or at the component root (instance variables).
* **Performance-Optimized:** Updates are batched through the `Binder`'s scheduler, preventing redundant DOM writes.

---

### 🎯 Conclusion

The `DataBindDirective` is more than a text-setter; it is a **Reactive Observer**. By coupling the **Dot-Path Algorithm** with the **Scoped Universe** model, it creates a robust and error-resistant bridge between your component's state and the user's screen.
