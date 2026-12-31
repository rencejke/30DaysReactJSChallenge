# JavaScript Functions

A **function** is a reusable block of code that performs a task. Functions make code **clean, reusable, and easy to test**.

## 1. Function Declaration

```js
function greet() {
  console.log('Hello!')
}

greet() // call it by name, with parentheses
```

## 2. Parameters and Return Values

**Parameters** are the names in the function definition. **Arguments** are the values you pass in. `return` sends a result back. Without it, the function returns `undefined`.

```js
function square(n) {
  return n * n
}

function fullName(firstName, lastName) {
  return `${firstName} ${lastName}`
}

console.log(square(10))                        // 100
console.log(fullName('Asabeneh', 'Yetayeh'))   // Asabeneh Yetayeh
```

A parameter can be any data type, including an array:

```js
function sumArray(arr) {
  let sum = 0
  for (const num of arr) sum += num
  return sum
}

console.log(sumArray([1, 2, 3, 4, 5])) // 15
```

## 3. Default Parameters

A default value is used when no argument is passed.

```js
function greetings(name = 'Peter') {
  return `${name}, welcome to 30 Days Of JavaScript!`
}

console.log(greetings())           // Peter, welcome...
console.log(greetings('Asabeneh')) // Asabeneh, welcome...
```

## 4. Function Expression (Anonymous Function)

A function without a name, stored in a variable.

```js
const square = function (n) {
  return n * n
}

console.log(square(2)) // 4
```

## 5. Arrow Function

A shorter syntax. A one-line arrow function without braces returns its result automatically.

```js
const square = (n) => n * n
const weight = (mass, gravity = 9.81) => `${mass * gravity} N`

console.log(square(2))         // 4
console.log(weight(100, 1.62)) // 162 N
```

Arrow functions also differ from regular functions: they have no `arguments` object and no `this` of their own.

## 6. Unlimited Arguments

**Regular functions** can use the array-like `arguments` object:

```js
function sumAll() {
  let sum = 0
  for (const num of arguments) sum += num
  return sum
}

console.log(sumAll(1, 2, 3, 4)) // 10
```

**Arrow functions** use a rest parameter (`...`), which gives a real array:

```js
const sumAll = (...args) => args.reduce((sum, num) => sum + num, 0)

console.log(sumAll(1, 2, 3, 4)) // 10
```

## 7. Self-Invoking Function

A function that runs as soon as it is defined.

```js
const squared = (function (n) {
  return n * n
})(10)

console.log(squared) // 100
```