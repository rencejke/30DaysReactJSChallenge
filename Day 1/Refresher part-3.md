# JavaScript Loops

Loops automate repetitive tasks. A loop runs until its condition becomes false.

| Loop | Best for |
|---|---|
| `for` | A known number of iterations |
| `while` | An unknown number of iterations |
| `do...while` | Running at least once |
| `for...of` | Array values (also strings, maps, sets) |
| `forEach` | Array items with their index |
| `for...in` | Object keys |

## for

```js
// for (initialization; condition; increment/decrement) { code }

for (let i = 0; i < 6; i++) {
  console.log(i) // 0 to 5
}

// Sum of all even numbers from 0 to 100
let sum = 0
for (let i = 0; i <= 100; i += 2) {
  sum += i
}

// Reverse an array
const nums = [1, 2, 3, 4, 5]
const reversed = []
for (let i = nums.length - 1; i >= 0; i--) {
  reversed.push(nums[i])
}
```

## while

```js
let count = prompt('Enter a positive number: ')
while (count > 0) {
  console.log(count)
  count--
}
```

## do...while

The body runs before the condition is checked.

```js
let count = 11
do {
  console.log(count) // runs once, even though the condition is false
  count++
} while (count < 11)
```

## for...of

```js
const countries = ['Finland', 'Sweden', 'Norway']
for (const country of countries) {
  console.log(country.toUpperCase())
}
```

## forEach

The callback receives the item, index and array.

```js
countries.forEach((country, i, arr) => {
  console.log(i, country.toUpperCase())
})
```

## for...in

```js
const user = { firstName: 'Asabeneh', country: 'Finland' }

for (const key in user) {
  console.log(key, user[key])
}
```

## break and continue

`break` stops the loop. `continue` skips to the next iteration.

```js
for (let i = 0; i <= 5; i++) {
  if (i === 3) break
  console.log(i) // 0 1 2
}

for (let i = 0; i <= 5; i++) {
  if (i === 3) continue
  console.log(i) // 0 1 2 4 5
}
```
# JavaScript Scope

Variables are declared with `var`, `let` or `const`. Scope determines where a variable can be accessed.

## Window scope

Assigning without `var`, `let` or `const` creates a property on the browser's `window` object. Avoid this; strict mode throws an error.

```js
a = 'JavaScript' // same as window.a
b = 10
```

## Global scope

A variable declared outside any function or block is accessible throughout the file. An inner variable with the same name *shadows* it.

```js
let a = 'JavaScript'
let b = 10

if (true) {
  let a = 'Python'
  let b = 100
  console.log(a, b) // Python 100
}

console.log(a, b) // JavaScript 10
```

## Local scope

A variable declared inside a function or block is only accessible there.

```js
function learnScope() {
  let c = 30 // available anywhere in this function

  if (true) {
    let d = 40 // available only in this block
    console.log(c, d) // 30 40
  }

  console.log(c) // 30
  console.log(d) // ReferenceError: d is not defined
}

learnScope()
```

## var vs. let and const

A **block** is code between curly brackets `{}`.

- `var` is function-scoped, so it leaks out of `if` blocks and loops.
- `let` and `const` are block-scoped.

```js
if (true) {
  var x = 1
  let y = 2
}
console.log(x) // 1
console.log(y) // ReferenceError: y is not defined

for (var i = 0; i < 3; i++) {
  console.log(i) // 0 1 2
}
console.log(i) // 3
```

## Which to use?

- Use `const` by default, including for arrays, objects and functions.
- Use `let` when you need to reassign the value.
- Avoid `var`.

A `const` variable can't be reassigned, but the contents of a `const` array or object can still change.

# JavaScript Objects

An object is a collection of key-value pairs. A value can be a string, number, boolean, array, object, function, `null` or `undefined`.

## Creating objects

```js
const empty = {}

const person = {
  firstName: 'Asabeneh',
  lastName: 'Yetayeh',
  country: 'Finland',
  skills: ['HTML', 'CSS', 'JavaScript'],
  'phone number': '+3584545454545',
}
```

## Accessing values

Use dot notation for simple key names. Use square brackets for keys with spaces, or keys stored in a variable.

```js
console.log(person.firstName)       // Asabeneh
console.log(person['phone number']) // +3584545454545
console.log(person.location)        // undefined (no such key)
```

## Methods and `this`

A function inside an object is a **method**. In a regular method call, `this` is the object. Don't use arrow functions for methods, because they take `this` from the surrounding scope.

```js
person.getFullName = function () {
  return `${this.firstName} ${this.lastName}`
}

console.log(person.getFullName()) // Asabeneh Yetayeh
```

## Adding and changing properties

Objects are mutable, even when declared with `const`.

```js
person.title = 'teacher'      // add
person.country = 'Ethiopia'   // change
person.skills.push('React')   // update a nested array
```

## Useful object methods

| Method | What it does |
|---|---|
| `Object.assign({}, obj)` | Makes a shallow copy |
| `Object.keys(obj)` | Returns an array of keys |
| `Object.values(obj)` | Returns an array of values |
| `Object.entries(obj)` | Returns an array of `[key, value]` pairs |
| `obj.hasOwnProperty(key)` | Checks whether a key exists on the object itself |

```js
const user = { firstName: 'Asabeneh', address: { city: 'Helsinki' } }
const copy = Object.assign({}, user);

console.log(copy);
// { firstName: 'Asabeneh', address: { city: 'Helsinki' } }

console.log(Object.keys(copy)); 
//[ 'firstName', 'address' ]

console.log(Object.values(copy));
//[ 'Asabeneh', { city: 'Helsinki' } ]

console.log(Object.entries(copy));
//[ [ 'firstName', 'Asabeneh' ], [ 'address', { city: 'Helsinki' } ] ]

console.log(copy.hasOwnProperty('score')); //false

copy.address.city = 'Espoo';
console.log(user.address.city); //Espoo
```

