// Exercises: Level 2

/*
#1 Write a code which can give grades to students according to theirs scores:

80-100, A
70-89, B
60-69, C
50-59, D
0-49, F

*/

const userInput = prompt("Enter your grade: ");

switch(true){
    case userInput >= 90 && userInput <= 100 :
    console.log('Grade: A');
    break;

    case userInput >= 70 && userInput <= 89 :
    console.log('Grade: B');
    break;

    case userInput >= 60 && userInput <= 69 :
    console.log('Grade: C');
    break;

    case userInput >= 50 && userInput <= 59 :
    console.log('Grade: D');
    break;

    case userInput >= 0 && userInput <= 49 :
    console.log('Grade: F');
    break;

    default:
    console.log('Invalid Grade');
}


/* 
#2 
Check if the season is Autumn, Winter, Spring or Summer. If the user input is :
September, October or November, the season is Autumn.
December, January or February, the season is Winter.
March, April or May, the season is Spring
June, July or August, the season is Summer
*/

const monthInput = prompt("Enter your Month: ").toLowerCase();

switch(true){
    
    case monthInput === 'september' || monthInput === 'october' || monthInput === 'november' :
    console.log('the season is Autumn');
    break;

    case monthInput === 'december' || monthInput === 'january' || monthInput === 'february' :
    console.log('the season is Winter');
    break;

    case monthInput === 'march' || monthInput === 'april' || monthInput === 'may' :
    console.log('the season is Spring');
    break;

    case monthInput === 'june' || monthInput === 'july' || monthInput === 'august' :
    console.log('the season is Summer');
    break;
    
}
