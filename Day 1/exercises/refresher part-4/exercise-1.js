// Exercises: Level 1

// #1  Declare a function fullName and it takes firstName, lastName as a parameter and it returns your full - name.

const fullName = (firstName, lastName) => firstName + ' ' + lastName
console.log(fullName('Clarence Jake', 'Bonilla'));


// #2 Declare a function addNumbers and it takes two two parameters and it returns sum.

const addNumbers = (num1, num2) => num1 + num2 
console.log(addNumbers(5, 6))

// #3 Area of a circle is calculated as follows: area = π x r x r. Write a function which calculates _areaOfCircle

const areaOfCircle = (r) =>{
    let pi = 3.14;
    let area = pi * r * r;
    
    return area;
}

console.log(areaOfCircle(5));

// #4 Temperature in oC can be converted to oF using this formula: 
// oF = (oC x 9/5) + 32. Write a function which convert oC to oF convertCelciusToFahrenheit.

const convertCelciusToFahrenheit = (celcius) => {

    let farenheit = ((celcius * (9/5)) + 32);
    return farenheit;

}

console.log(convertCelciusToFahrenheit(1)); //33.8


/* #5

Body mass index(BMI) is calculated as follows: bmi = weight in Kg / (height x height) in m2. 
Write a function which calculates bmi. BMI is used to broadly define different weight
groups in adults 20 years old or older.Check if a person is underweight, 
normal, overweight or obese based the information given below.

The same groups apply to both men and women.
Underweight: BMI is less than 18.5
Normal weight: BMI is 18.5 to 24.9
Overweight: BMI is 25 to 29.9
Obese: BMI is 30 or more

*/

const checkBMI = (weight, height) => {
    
    let computeBMI = (weight / (height * height)).toFixed(2);

    switch(true){
    
    case computeBMI < 18.5:
    return `BMI:${computeBMI}, \nClassification: Underweight`;
    break; 

    case computeBMI >= 18.5 && computeBMI <= 24.9:
    return  `BMI:${computeBMI}, \nClassification: Normal Weight`;
    break; 

    case computeBMI >= 25 && computeBMI <= 29.9:
    return `BMI:${computeBMI}, \nClassification: Overweight`;
    break; 

    case computeBMI >= 30:
    return `BMI:${computeBMI}, \nClassification: Obese`;
    break; 

    default:
    return 'Error';
    break;

    }

}

//80kg
//1.60m
let result = checkBMI(80, 1.60);
console.log(result);


//#6 Write a function called checkSeason, it takes a month parameter and returns the season:Autumn, Winter, Spring or Summer.

const checkSeason = (month) =>{

switch (month) {
    case 'september':
    case 'october':
    case 'november':
        return 'Autumn';
        break;

    case 'december':
    case 'january':
    case 'february':
         return 'Winter';
        break;

    case 'march':
    case 'april':
    case 'may':
        return 'Spring';
        break;

    case 'june':
    case 'july':
    case 'august':
        return 'Summer';
        break;    

    default:
        console.log('Invalid month');
}

}


let result2 = checkSeason('december');
console.log(result2);








