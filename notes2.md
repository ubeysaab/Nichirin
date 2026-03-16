## Function Signature 
The signature is the combination of the **name of the function**, **its parameters** (inputs), **and their order**.


### The "Strict" Signature (Positional)

```js 
// The signature says: "I need 3 strings, in THIS exact order."
function getButtonClasses(variant: string, size: string, className: string) { ... }

// To use it: the data is tied to its position (1st, 2nd, 3rd).
getButtonClasses("primary", "md", "mt-4");

```
🚨The Problem: If you want to add **fullWidth** next month, **you have to change the signature to (variant, size, className, fullWidth)**. Now, **every single file in your project that uses getButtonClasses is broken because they are only sending 3 things instead of 4**.

### The "Senior" Extensibility (Options Object Pattern)
```js
// The data is wrapped in an object, and the names (keys) tell the function what is what.
function buttonVariants(options: { variant?, size?, className?, fullWidth? })
```
Because the input **is just one object**, you can add 100 new properties to that object and you **never have to change the signature of the function** call in your other files.