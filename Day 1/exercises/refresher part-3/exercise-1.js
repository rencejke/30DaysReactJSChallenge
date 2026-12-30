// Exercises: Level 1

//#1 Create an empty object called dog

const dog = {};

// #2 Print the the dog object on the console

console.log(dog); //{}

// #3 Add name, legs, color, age and bark properties for the dog object. 
// The bark property is a method which return woof woof

dog.name = 'browny';
dog.legs = 4;
dog.color = 'brown';
dog.age = 5;
dog.bark = function(){
    return 'woof woof';
}
console.log(dog);

// #4 Get name, legs, color, age and bark value from the dog object

console.log(dog.name); //browny
console.log(dog.legs); //4 
console.log(dog.color); //brown 
console.log(dog.age); //5 
console.log(dog.bark()); // woof woof

// #5  Set new properties the dog object: breed, getDogInfo

dog.isBreed = false;
dog.breed = null;
dog.getDogInfo = function(){
    return `I have a dog named ${this.name}. He has ${this.legs} legs. The color of his fur is ${this.color}. He is ${this.age} years old. His breed is ${this.isBreed ? this.breed : 'My dog doesn\'t have a breed' }.`
}

console.log(dog.getDogInfo());








