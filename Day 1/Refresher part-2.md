# JavaScript Conditionals

Conditionals make decisions based on whether a condition is `true` or `false`, controlling which code runs.

## `if`

Runs a block only if the condition is `true`.

```javascript
let num = 3;

if (num > 0) {
  console.log(`${num} is a positive number`);
}
```

## `if...else`

Runs one block if the condition is `true`, and another if it's `false`.

```javascript
let num = -3;

if (num > 0) {
  console.log(`${num} is positive`);
} else {
  console.log(`${num} is zero or negative`);
}
```

## `if...else if...else`

Checks several conditions in order. Only the first `true` block runs; if none match, `else` runs.

```javascript
let a = 0;

if (a > 0) {
  console.log(`${a} is positive`);
} else if (a < 0) {
  console.log(`${a} is negative`);
} else if (a === 0) {
  console.log(`${a} is zero`);
} else {
  console.log(`${a} is not a number`);
}
```

Another example:

```javascript
let weather = 'sunny';

if (weather === 'rainy') {
  console.log('Take a raincoat.');
} else if (weather === 'cloudy') {
  console.log('You might need a jacket.');
} else if (weather === 'sunny') {
  console.log('Go out freely.');
} else {
  console.log('No need for a raincoat.');
}
```

## `switch`

An alternative to a long `else if` chain. It runs the matching `case`; `break` stops execution from continuing into the next one, and `default` runs if nothing matches.

```javascript
let weather = 'cloudy';

switch (weather) {
  case 'rainy':
    console.log('Take a raincoat.');
    break;
  case 'cloudy':
    console.log('You might need a jacket.');
    break;
  case 'sunny':
    console.log('Go out freely.');
    break;
  default:
    console.log('No need for a raincoat.');
}
```

**Using `switch (true)`** lets you test conditions instead of exact values:

```javascript
let num = 5;

switch (true) {
  case num > 0:
    console.log('Number is positive');
    break;
  case num === 0:
    console.log('Number is zero');
    break;
  case num < 0:
    console.log('Number is negative');
    break;
  default:
    console.log('Invalid number');
}
```

## Ternary Operator

A shorter form of `if...else`, common in React for conditional rendering.

```javascript
// condition ? valueIfTrue : valueIfFalse
let isRaining = true;

isRaining
  ? console.log('You need a raincoat.')
  : console.log('No need for a raincoat.');
```

## Which One to Use

| Statement | Best for |
| --------- | -------- |
| `if` | A single condition |
| `if...else` | Two possible outcomes |
| `else if` | Several conditions |
| `switch` | Matching one value against many cases |
| Ternary | A short `if...else` |