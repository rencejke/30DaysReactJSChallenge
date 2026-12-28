// Exercise: Level 2

/* 
 #1 Create a separate countries.js file and
 store the countries array into this file, 
 create a separate file web_techs.js and store the 
 webTechs array into this file. Access both file in main.js file.
*/
import { countries } from './countries.js';
import { webTechs } from './webTechs.js';

/* 

 #2 First remove all the punctuations 
 and change the string to array and count the number 
 of words in the array

*/

let text =
  'I love teaching and empowering people. I teach HTML, CSS, JS, React, Python.'
const cleanText = text.replace(/,/g, '');
const words = cleanText.split(' ');

console.log(words);
console.log(words.length);

/*

[
  'I',          'love',
  'teaching',   'and',
  'empowering', 'people.',
  'I',          'teach',
  'HTML',       'CSS',
  'JS',         'React',
  'Python.'
]

13

*/ 

/*
#3 In the following shopping cart add, remove, edit items

- add 'Meat' in the beginning of your shopping cart if it has not been already added
- add Sugar at the end of you shopping cart if it has not been already added
- remove 'Honey' if you are allergic to honey
- modify Tea to 'Green Tea'

*/

const shoppingCart = ['Milk', 'Coffee', 'Tea', 'Honey'];

let meatCheck = shoppingCart.indexOf('Meat');
let sugarCheck = shoppingCart.indexOf('Sugar');
let isAllergicToHoney = false;

if(meatCheck === -1){
    shoppingCart.unshift('Meat');
}
if(sugarCheck === -1){
    shoppingCart.push('Sugar');
}
if(isAllergicToHoney)
{
    shoppingCart.splice(4, 1);
}

for(let i = 0; i < shoppingCart.length; i++){
    if(shoppingCart[i].toLocaleLowerCase() === 'tea'){
        shoppingCart[i] = 'Green Tea';
    }
}

console.log(shoppingCart);

// #4 In countries array check if 'Ethiopia' exists in the array if it exists print 'ETHIOPIA'. If it does not exist add to the countries list.

import { countries } from './countries.js';

if(countries.includes('Ethiopia') === true){
    console.log('ETHIOPIA');
}else{
    countries.push('Ethiopia');
}

// #5 In the webTechs array check if Sass exists in the array and if it exists print 
// 'Sass is a CSS preprocess'. If it does not exist add Sass to the array and print the array.

import { webTechs } from './webTechs.js';

if(webTechs.includes('Sass') === true){
    console.log('Sass is a CSS preprocess');
}else{
    webTechs.push('Sass');
    console.log(webTechs);
}

// #6 Concatenate the following two variables and store it in a fullStack variable.

const frontEnd = ['HTML', 'CSS', 'JS', 'React', 'Redux'];
const backEnd = ['Node', 'Express', 'MongoDB'];

const fullStack = frontEnd.concat(backEnd);

console.log(fullStack); //["HTML", "CSS", "JS", "React", "Redux", "Node", "Express", "MongoDB"]









 
