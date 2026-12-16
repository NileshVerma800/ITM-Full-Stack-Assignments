# Case Study No. 28 – SCOPETRAP – var, let AND const BUGS IN A FLASH-SALE COUNTDOWN SCRIPT

## Screenshot

| Before the fix | After the fix |
|---|---|
| ![Buggy output](screenshots/buggy-output.png) | ![Fixed output](screenshots/fixed-output.png) |

## Tech Info

- JavaScript: scope (global, function, block), hoisting, temporal dead zone, `var` / `let` / `const`
- `setTimeout` and closures
- Browser DevTools console, VS Code Live Server, Node.js

## Outcome

The original script prints `undefined` instead of the sale name, stops with `ReferenceError: extra is not defined`, and then prints `Slot 4` three times. The corrected script uses only `let` and `const` and prints the sale name, Slot 1, Slot 2, Slot 3, the bonus and the extra value, without reassigning a constant.

## How to run

1. Open the `Case-Study-28` folder in VS Code.
2. Right-click `index.html` → **Open with Live Server**.
3. Click **Run original (buggy) script** or **Run corrected script**. The output is shown on the page and in the browser console (Cmd + Option + J).

Node.js: `node buggy.js` and `node fixed.js`.

## Files

| File | Purpose |
|---|---|
| `buggy.js` | Original script, unchanged |
| `fixed.js` | Corrected script using `let` and `const` |
| `buggy.html`, `fixed.html` | Show the code and its output |
| `mirror.js` | Copies console output and errors onto the page |
| `index.html`, `style.css` | Home page and styling |

## Task 1 – Predicted output, line by line

| Line | Code | Prediction | Reason |
|---|---|---|---|
| 1 | `console.log(saleName);` | `undefined` | `var saleName` is hoisted and set to `undefined` before the code runs |
| 2 | `var saleName = "Festive Mega Sale";` | no output | value assigned now |
| 3 | `const discount = 40;` | no output | |
| 4–6 | `for (var i = 1; i <= 3; i++) setTimeout(...)` | nothing yet | three callbacks scheduled for 100 ms later; all share one function-scoped `i` |
| 7 | `if (true) { var bonus = 5; let extra = 2; }` | no output | `bonus` leaks out of the block; `extra` exists only inside it |
| 8 | `console.log(bonus, extra);` | **ReferenceError: extra is not defined** | `extra` is block-scoped. **Execution stops here** |
| 9 | `discount = 50;` | never runs | would have thrown `TypeError: Assignment to constant variable.` |
| later | timer callbacks | `Slot 4` × 3 | the loop finished before the timers fired, so `i` is already 4 |

## Task 2 – Actual output

Browser:
```
undefined
Uncaught ReferenceError: extra is not defined
Slot 4
Slot 4
Slot 4
```
The three `Slot 4` lines appear **after** the error, because the timers were scheduled before line 8 failed. The error stops the rest of the script, not timers that are already queued.

Node.js prints `undefined` and the ReferenceError, then exits, so the `Slot 4` lines do not appear: an uncaught error ends the Node process.

The prediction matched, except for one point that is easy to miss: the slots still print after the error in the browser.

## Task 3 – Corrected script

```js
const saleName = "Festive Mega Sale";
console.log(saleName);

let discount = 40;

for (let i = 1; i <= 3; i++) {
  setTimeout(() => console.log("Slot " + i), 100);
}

let bonus;
let extra;
if (true) {
  bonus = 5;
  extra = 2;
}

setTimeout(() => console.log(bonus, extra), 100);

discount = 50;
console.log("Discount: " + discount + "%");
```

Output:
```
Festive Mega Sale
Discount: 50%
Slot 1
Slot 2
Slot 3
5 2
```

| Bug | Fix |
|---|---|
| `saleName` used before it is declared (prints `undefined`) | Declared with `const` before it is used |
| `var i` shared by all three callbacks (prints `Slot 4` three times) | `let i` creates a new binding for each iteration |
| `extra` used outside its block (ReferenceError) | `bonus` and `extra` declared with `let` outside the block and assigned inside it |
| `var bonus` leaks out of the block | Replaced by `let` declared at the right level |
| `discount = 50` reassigns a constant (TypeError) | `discount` is a value that changes, so it is declared with `let` |

The bonus line is printed by a timer with the same 100 ms delay, so it appears after the three slots: timers with equal delays run in the order they were scheduled.

## Task 4 – Scope diagram (corrected program)

```mermaid
flowchart TB
  G["Global / script scope<br/>saleName (const)<br/>discount (let)<br/>bonus (let)<br/>extra (let)"]
  L1["for-loop block, iteration 1<br/>i = 1"]
  L2["iteration 2<br/>i = 2"]
  L3["iteration 3<br/>i = 3"]
  C1["callback: Slot 1"]
  C2["callback: Slot 2"]
  C3["callback: Slot 3"]
  IF["if block<br/>(assigns bonus, extra)"]
  G --> L1 --> C1
  G --> L2 --> C2
  G --> L3 --> C3
  G --> IF
```

Each loop iteration has its own block scope with its own `i`, and each callback closes over that iteration's `i`. The `if` block only assigns variables that belong to the outer scope.

## Analytical questions

**Q1. What is the temporal dead zone, and how would line 1 behave if `saleName` were declared with `let`?**
The temporal dead zone is the time between the start of a scope and the line where a `let` or `const` variable is declared. The variable is hoisted but not initialised, so any access in that period throws. With `let saleName`, line 1 would throw `ReferenceError: Cannot access 'saleName' before initialization`, and nothing else would run, not even the loop timers.

**Q2. Why does the loop print "Slot 4" three times with `var` but the correct numbers with `let`?**
`var` is function-scoped, so there is only one `i` for the whole loop. The callbacks run after 100 ms, when the loop has ended and `i` is 4, so all three read 4. `let` is block-scoped and creates a fresh `i` for every iteration, so each callback keeps its own value (1, 2, 3).

**Q3. Does `const` make an object immutable?**
No. `const` stops the variable from being reassigned, but the object it points to can still change.
```js
const sale = { name: "Festive", discount: 40 };
sale.discount = 50;
sale = {};
```
The second line works (discount becomes 50). The third line throws `TypeError: Assignment to constant variable.` To stop changes to the object itself, use `Object.freeze(sale)`, which is shallow (nested objects can still change).
