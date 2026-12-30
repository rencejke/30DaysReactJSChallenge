// Exercises: Level 3

// #1 Write a program which tells the number of days in a month.
// #2 Write a program which tells the number of days in a month, now consider leap year.

const date = new Date();
const dateInput = prompt('Enter a Month:').toLowerCase();

//makes a word into a sentence case
const toSentenceCase = (str) =>{
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

switch (dateInput) {
    case 'january':
    case 'march':
    case 'may':
    case 'july':
    case 'august':
    case 'october':
    case 'december':
        console.log(`${toSentenceCase(dateInput)} has 31 days`);
        break;

    case 'april':
    case 'june':
    case 'september':
    case 'november':
        console.log(`${toSentenceCase(dateInput)} has 30 days`);
        break;

    case 'february':
        if(date.getFullYear % 4 === 0){
        console.log(`${toSentenceCase(dateInput)} has 29 days`);
        }else{
        console.log(`${toSentenceCase(dateInput)} has 28 days`);
        }
        break;

    default:
        console.log('Invalid month');
}

