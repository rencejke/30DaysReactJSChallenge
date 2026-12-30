// Exercises: Level 2

const users = {
  Alex: {
    email: 'alex@alex.com',
    skills: ['HTML', 'CSS', 'JavaScript'],
    age: 20,
    isLoggedIn: false,
    points: 30
  },
  Asab: {
    email: 'asab@asab.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'Redux', 'MongoDB', 'Express', 'React', 'Node'],
    age: 25,
    isLoggedIn: false,
    points: 50
  },
  Brook: {
    email: 'daniel@daniel.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux'],
    age: 30,
    isLoggedIn: true,
    points: 50
  },
  Daniel: {
    email: 'daniel@alex.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'Python'],
    age: 20,
    isLoggedIn: false,
    points: 40
  },
  John: {
    email: 'john@john.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux', 'Node.js'],
    age: 20,
    isLoggedIn: true,
    points: 50
  },
  Thomas: {
    email: 'thomas@thomas.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    age: 20,
    isLoggedIn: false,
    points: 40
  },
  Paul: {
    email: 'paul@paul.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'MongoDB', 'Express', 'React', 'Node'],
    age: 20,
    isLoggedIn: false,
    points: 40
  }
}

//#1

//Find the person who has many skills in the users object.

let numOfPrprties = Object.keys(users).length;

let count = 0;
let userMostSkills = '';

for(let i = 0; i < numOfPrprties; i++){
    
    let usersKey = Object.keys(users)[i]
    let userSkillsCount = users[Object.keys(users)[i]].skills.length;

    if(userSkillsCount > count){
        count = userSkillsCount;
        userMostSkills = usersKey;
    }
}

console.log(`Number of skills: ${count}`);
console.log(`User with most skills: ${userMostSkills}`);

/*

Number of skills: 8
User with most skills: Asab

*/

const usersWithMERN = [];

for(let i = 0; i < numOfPrprties; i++){
    
    let usersKeyVal = Object.keys(users)[i]
    let usersSkillsVal = users[Object.keys(users)[i]].skills;
    
    if(usersSkillsVal.includes('MongoDB')&&
       usersSkillsVal.includes('Express') &&
       usersSkillsVal.includes('React')&&
       usersSkillsVal.includes('Node')){

       usersWithMERN.push(usersKeyVal);
       
    }

}

console.log(usersWithMERN);

// #4 Set your name in the users object without modifying the original users object

users.Clarence = {
    email: 'cj@gmail.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'MongoDB', 'Express', 'React', 'Node'],
    age: 25,
    isLoggedIn: false,
    points: 90
}

console.log(users.Clarence);

// #5 Get all keys or properties of users object

const usersKeys = Object.keys(users);
console.log(usersKeys);

// #6 Get all the values of users object

const usersVals = Object.values(users);
console.log(usersVals);

// #7 Use the countries object to print a country name, capital, populations and languages.

import { countries } from './countries_data'

let numOfCountries = countries.length; //250

for(let i = 0; i < numOfCountries; i++){
    console.log(`Country: ${countries[i].name}`);
    console.log(`Countrie's Capital: ${countries[i].capital}`);
    console.log(`Countrie's Population: ${countries[i].population}`);
    console.log(`Countrie's Languages: ${countries[i].languages}`);
    console.log('===============================================')
}











