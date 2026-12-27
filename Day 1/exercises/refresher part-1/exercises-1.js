const countries = [
  'Albania',
  'Bolivia',
  'Canada',
  'Denmark',
  'Ethiopia',
  'Finland',
  'Germany',
  'Hungary',
  'Ireland',
  'Japan',
  'Kenya',
]

const webTechs = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Redux',
  'Node',
  'MongoDB',
]

//1 Declare an empty array;

const emptyArr = [];

//2 Declare an array with more than 5 number of elements
const arr = Array(6);

//3 Find the length of your array
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
console.log(numbers.length) //10

//4 Get the first item, the middle item and the last item of the array

let middle = numbers.length / 2

console.log(numbers[0]) //1
console.log(numbers[middle - 1]) //5
console.log(numbers[middle]) //6 
console.log(numbers[numbers.length - 1]) //10

//5 Declare an array called mixedDataTypes, put different data types in
// the array and find the length of the array. The array size should be greater than 5

const mixedDataTypes = [
    'Clarence', 25, 
    'November',
    1987,
    { relationship: true },
    { country: 'Philippines', city: 'Manila' },
    { skills: ['HTML', 'CSS', 'JS', 'React', 'Python']}
];

//6 Declare an array variable name itCompanies and assign initial values Facebook, Google, Microsoft, Apple, IBM, Oracle and Amazon

const itCompanies = ['Facebook', 'Google', 'Microsoft', 'Apple', 'IBM', 'Oracle', 'Amazon'];

//7 Print the array using console.log()

console.log(itCompanies);

// 8 Print the number of companies in the array

console.log(itCompanies.length) //7

// 9 Print the first company, middle and last company

console.log(itCompanies[0]); //Facebook
console.log(itCompanies[Math.floor(itCompanies.length / 2)]); //Apple
console.log(itCompanies[itCompanies.length - 1]); //Amazon

//10 Print out each company

for(let i = 0; i < itCompanies.length; i++){
    console.log(itCompanies[i]);
}

/* 
Facebook
Google
Microsoft
Apple
IBM
Oracle
Amazon
*/


//10 Change each company name to uppercase one by one and print them out

for(let i = 0; i < itCompanies.length; i++){
    console.log(itCompanies[i].toUpperCase());
}


//11 Change each company name to uppercase one by one and print them out

for(let i = 0; i < itCompanies.length; i++){
    console.log(itCompanies[i].toUpperCase());
}

/*
FACEBOOK
GOOGLE
MICROSOFT
APPLE
IBM
ORACLE
AMAZON
*/

//12 Print the array like as a sentence: Facebook, Google, Microsoft, Apple, IBM,Oracle and Amazon are big IT companies.

let firstCompanies = itCompanies.slice(0, 6).join(', ');
let secondCompany = itCompanies[itCompanies.length - 1];

let sentence = firstCompanies + ', and ' + secondCompany + ' are big IT Companies';

console.log(sentence);

/*Facebook, Google, Microsoft, Apple, IBM, Oracle, and Amazon are big IT Companies*/

//13 Check if a certain company exists in the itCompanies array. If it exist return the company else return a company is not found

let itemCheck = itCompanies.indexOf('Yahoo');

if(itemCheck !== -1){
    console.log('company is existed');
}else{
    console.log('company is not found');
}

//14 Filter out companies which have more than one 'o' without the filter method

// let itCompanies2 = [];

// for(let i =0; i < itCompanies; i++){
    
//    let itemCheck = itCompanies.split('');

//    if()

// } 

























