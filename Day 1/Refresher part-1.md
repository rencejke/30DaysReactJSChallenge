# JavaScript Basics

## Contents

1. [Adding JavaScript to a Web Page](#adding-javascript-to-a-web-page)
2. [Variables](#variables)
3. [Data Types](#data-types)
4. [Arrays](#arrays)
5. [Array Methods](#array-methods)

---

## Adding JavaScript to a Web Page

JavaScript can be added to a web page in four ways:

1. Inline script
2. Internal script
3. External script
4. Multiple external scripts

### Inline Script

Create a project folder named `30DaysOfReactJS`, add an `index.html` file, paste in the code below, and open it in a browser such as Chrome.

```html
<!DOCTYPE html>
<html>
  <head>
    <title>30DaysOfScript:Inline Script</title>
  </head>
  <body>
    <button onclick="alert('Welcome to 30 Days Of React JavaScript!')">Click Me</button>
  </body>
</html>
```

### Internal Script

JavaScript can be written inside the HTML document using the `<script>` tag, in either the `<head>` or the `<body>`. Placing it at the end of the `<body>` is generally preferred.

**In the head:**

```html
<!DOCTYPE html>
<html>
  <head>
    <title>30DaysOfScript:Internal Script</title>
    <script>
      console.log('Welcome to 30 Days Of React JavaScript!')
    </script>
  </head>
  <body></body>
</html>
```

**At the end of the body (preferred):**

You can also use JavaScript with HTML elements, such as an `onclick` event that displays an alert.

```html
<!DOCTYPE html>
<html>
  <head>
    <title>30DaysOfScript:Internal Script</title>
  </head>
  <body>
    <button onclick="alert('Welcome to 30 Days Of React JavaScript!');">Click Me</button>
    <script>
      console.log('Welcome to 30 Days Of React JavaScript!')
    </script>
  </body>
</html>
```

### External Script

Create a separate file with a `.js` extension (for example, `introduction.js`) in your project folder. Link it to your HTML with the `<script>` tag, preferably at the end of the `<body>`.

**`introduction.js`**

```javascript
console.log('Welcome to 30DaysOfJavaScript')
```

**`index.html`**

```html
<!DOCTYPE html>
<html>
  <head>
    <title>30DaysOfJavaScript:External script</title>
  </head>
  <body>
    <script src="introduction.js"></script>
  </body>
</html>
```

### Multiple External Scripts

You can link several JavaScript files. They run in the order listed.

```html
<body>
  <script src="helloworld.js"></script>
  <script src="introduction.js"></script>
</body>
```

---

## Variables

Use `let` and `const` to declare variables. Avoid `var`: it is function-scoped, while `let` and `const` are block-scoped.

| Keyword | Can be reassigned? |
| ------- | ------------------ |
| `let`   | Yes                |
| `const` | No                 |

---

## Data Types

JavaScript has several data types. See the [Data Types Guide](https://github.com/Asabeneh/30-Days-Of-JavaScript/blob/master/02_Day_Data_types/02_day_data_types.md) for details.

---

## Arrays

An array is an ordered, modifiable collection that stores multiple values in a single variable. It can hold different data types and duplicate values.

- Each element has an index, starting at `0`.
- The last index is `length - 1`.

### Creating an Empty Array

```javascript
const arr1 = [];      // Square brackets (recommended)
const arr2 = Array(); // Array constructor
```

Using `const` prevents reassigning the variable, but you can still change the array's contents.

### Creating an Array with Values

Use square brackets, and `.length` to count the elements.

```javascript
const fruits = ['banana', 'orange', 'mango', 'lemon'];

console.log(fruits.length); // 4
```

Arrays can mix strings, numbers, booleans, objects and more:

```javascript
const arr = [
  'Asabeneh',
  250,
  true,
  { country: 'Finland', city: 'Helsinki' },
  { skills: ['HTML', 'CSS', 'JS', 'React', 'Python'] },
];

console.log(arr);
```

### Creating an Array with `split()`

`split()` turns a string into an array by breaking it at a delimiter.

| Call         | Splits by      |
| ------------ | -------------- |
| `split('')`  | Each character |
| `split(',')` | Commas         |
| `split(' ')` | Spaces         |

> **Note:** `split()` keeps punctuation and any whitespace that isn't the delimiter, unless you clean it yourself.

### Accessing Items by Index

```javascript
const fruits = ['banana', 'orange', 'mango', 'lemon'];

console.log(fruits[0]);                 // banana (first)
console.log(fruits[1]);                 // orange (second)
console.log(fruits[fruits.length - 1]); // lemon  (last)
```

### Modifying Elements

Arrays are mutable. Use `array[index] = newValue` to replace an element.

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers[0] = 10;
numbers[1] = 20;

console.log(numbers); // [10, 20, 3, 4, 5]
```

---

## Array Methods

Common tools for working with arrays include `length`, `concat()`, `indexOf()`, `slice()`, `splice()`, `join()`, `includes()`, `push()`, `pop()`, `shift()` and `unshift()`.

### `Array()` Constructor

You can give the constructor a length.

```javascript
const arr = Array();               // Empty array
const eightEmptyValues = Array(8); // 8 empty slots
```

### `fill()`

Fills every element with the same value.

```javascript
const eightXvalues = Array(8).fill('X');
// ['X', 'X', 'X', 'X', 'X', 'X', 'X', 'X']

const eight0values = Array(8).fill(0);
// [0, 0, 0, 0, 0, 0, 0, 0]

const four4values = Array(4).fill(4);
// [4, 4, 4, 4]
```

### `concat()`

Combines arrays into a new one, leaving the originals unchanged.

```javascript
const firstList = [1, 2, 3];
const secondList = [4, 5, 6];
const thirdList = firstList.concat(secondList);

console.log(thirdList); // [1, 2, 3, 4, 5, 6]
```

### `length`

A property (no parentheses) that gives the number of elements.

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.length); // 5
```

### `indexOf()`

Returns the index of the first match, or `-1` if the element isn't found.

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.indexOf(5)); // 4
console.log(numbers.indexOf(1)); // 0
console.log(numbers.indexOf(6)); // -1
```

You can use it to check whether an element exists:

```javascript
const fruits = ['banana', 'orange', 'mango', 'lemon'];
const index = fruits.indexOf('banana');

// With if...else
if (index !== -1) {
  console.log('This fruit exists in the array');
} else {
  console.log('This fruit does not exist in the array');
}

// With a ternary operator
index !== -1
  ? console.log('This fruit exists in the array')
  : console.log('This fruit does not exist in the array');
```

### `lastIndexOf()`

Returns the index of the last match, or `-1` if the element isn't found.

```javascript
const numbers = [1, 2, 3, 4, 5, 3, 1, 2];

console.log(numbers.lastIndexOf(2)); // 7
console.log(numbers.lastIndexOf(1)); // 6
console.log(numbers.lastIndexOf(4)); // 3
console.log(numbers.lastIndexOf(6)); // -1
```

### `includes()`

Returns `true` if the element exists and `false` if it doesn't.

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.includes(5)); // true
console.log(numbers.includes(0)); // false
```

### `Array.isArray()`

Checks whether a value is an array.

```javascript
const numbers = [1, 2, 3, 4, 5];
const number = 100;

console.log(Array.isArray(numbers)); // true
console.log(Array.isArray(number));  // false
```

### `toString()`

Converts an array to a comma-separated string.

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.toString()); // "1,2,3,4,5"
```

### `join()`

Converts an array to a string using the separator you choose (a comma by default).

```javascript
const names = ['Asabeneh', 'Mathias', 'Elias', 'Brook'];

console.log(names.join());      // Asabeneh,Mathias,Elias,Brook
console.log(names.join(' '));   // Asabeneh Mathias Elias Brook
console.log(names.join(' # ')); // Asabeneh # Mathias # Elias # Brook
```

### `slice()`

Copies part of an array without changing the original. It takes a start index (included) and an end index (excluded).

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.slice(1, 4)); // [2, 3, 4]
```

### `splice()`

Adds, removes or replaces elements **in the original array**. It takes a start index, the number of elements to remove, and any elements to add.

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

numbers.splice(3, 3, 7, 8, 9);

console.log(numbers); // [1, 2, 3, 7, 8, 9]
```

> **Key difference:** `slice()` leaves the original alone, while `splice()` changes it.

### `push()`

Adds one or more elements to the end.

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.push(6);

console.log(numbers); // [1, 2, 3, 4, 5, 6]
```

### `pop()`

Removes the last element.

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.pop();

console.log(numbers); // [1, 2, 3, 4]
```

### `shift()`

Removes the first element.

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.shift();

console.log(numbers); // [2, 3, 4, 5]
```

### `unshift()`

Adds one or more elements to the beginning.

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.unshift(0);

console.log(numbers); // [0, 1, 2, 3, 4, 5]
```

### `reverse()`

Reverses the order of the original array.

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.reverse();

console.log(numbers); // [5, 4, 3, 2, 1]
```

### `sort()`

Sorts the original array. By default it compares elements as strings.

```javascript
const webTechs = ['HTML', 'CSS', 'JavaScript', 'React', 'Redux'];

webTechs.sort();
console.log(webTechs); // ['CSS', 'HTML', 'JavaScript', 'React', 'Redux']

webTechs.reverse();
console.log(webTechs); // ['Redux', 'React', 'JavaScript', 'HTML', 'CSS']
```

To sort numbers correctly, pass a compare function:

```javascript
const scores = [10, 2, 33, 4];

scores.sort((a, b) => a - b);
console.log(scores); // [2, 4, 10, 33]
```

### Arrays of Arrays

An array can contain other arrays. This is called a nested array.

```javascript
const frontEnd = ['HTML', 'CSS', 'JS', 'React'];
const backEnd = ['Node', 'Express', 'MongoDB'];
const fullStack = [frontEnd, backEnd];

console.log(fullStack.length); // 2
console.log(fullStack[0]);     // ['HTML', 'CSS', 'JS', 'React']
console.log(fullStack[1]);     // ['Node', 'Express', 'MongoDB']
console.log(fullStack[0][1]);  // CSS
```

### Quick Recap

| Method | Purpose | Changes original? |
| ------ | ------- | ----------------- |
| `indexOf()` | Finds the first index of an element | No |
| `lastIndexOf()` | Finds the last index of an element | No |
| `includes()` | Checks whether an element exists | No |
| `Array.isArray()` | Checks whether a value is an array | No |
| `concat()` | Combines arrays | No |
| `toString()` | Converts to a string | No |
| `join()` | Converts to a string with a separator | No |
| `slice()` | Copies part of an array | No |
| `splice()` | Adds, removes or replaces | Yes |
| `fill()` | Fills with one value | Yes |
| `push()` | Adds to the end | Yes |
| `pop()` | Removes from the end | Yes |
| `shift()` | Removes from the beginning | Yes |
| `unshift()` | Adds to the beginning | Yes |
| `reverse()` | Reverses the order | Yes |
| `sort()` | Sorts the elements | Yes |