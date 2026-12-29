//Exercises Level 3

/* 

#1 The following is an array of 10 students ages: 


- Sort the array and find the min and max age 
- Find the median age(one middle item or two middle items divided by two) 
- Find the average age(all items divided by number of items) 
- Find the range of the ages(max minus min) 
- Compare the value of (min - average) and (max - average), use abs() method

*/
const ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24]  

//#1  Sort the array and find the min and max age 
let sortedArray = ages.sort((a,b)=> a - b);
let minVal = Math.min(...sortedArray);
let maxVal = Math.max(...sortedArray);
console.log(sortedArray); //[ 19, 19, 20, 22, 24, 24, 24, 25, 25, 26 ]
console.log(minVal); //19
console.log(maxVal); //26

//#1  Find the median age(one middle item or two middle items divided by two) 

if(sortedArray.length % 2 === 0){

let middleOne = (sortedArray.length  / 2) - 1;
let middleTwo = sortedArray.length  / 2;

let computeMiddle = (sortedArray[middleOne] + sortedArray[middleTwo]) / 2;

console.log(computeMiddle); //24

} else{
    let computeMiddle = Math.floor(sortedArray.length / 2);
    console.log(sortedArray[computeMiddle]);
}

//#1 Find the range of the ages(max minus min) 

let range = maxVal - minVal
console.log(range) //7

//#1 Compare the value of (min - average) and (max - average), use abs() method

let average = sortedArray.reduce((acc, curr) => acc + curr, 0) / sortedArray.length
let compareMin = minVal - average;
let compareMax = maxVal - average;

console.log(average) //22.8
console.log(Math.abs(compareMin)); //3.8000000000000007
console.log(compareMax); //3.1999999999999993

//#2 Slice the first ten countries from the countries array

const countries = [
  'Afghanistan',
  'Albania',
  'Algeria',
  'Andorra',
  'Angola',
  'Antigua and Barbuda',
  'Argentina',
  'Armenia',
  'Australia',
  'Austria',
  'Azerbaijan',
  'Bahamas',
  'Bahrain',
  'Bangladesh',
  'Barbados',
  'Belarus',
  'Belgium',
  'Belize',
  'Benin',
  'Bhutan',
  'Bolivia',
  'Bosnia and Herzegovina',
  'Botswana',
  'Brazil',
  'Brunei',
  'Bulgaria',
  'Burkina Faso',
  'Burundi',
  'Cambodia',
  'Cameroon',
  'Canada',
  'Cape Verde',
  'Central African Republic',
  'Chad',
  'Chile',
  'China',
  'Colombi',
  'Comoros',
  'Congo (Brazzaville)',
  'Congo',
  'Costa Rica',
  "Cote d'Ivoire",
  'Croatia',
  'Cuba',
  'Cyprus',
  'Czech Republic',
  'Denmark',
  'Djibouti',
  'Dominica',
  'Dominican Republic',
  'East Timor (Timor Timur)',
  'Ecuador',
  'Egypt',
  'El Salvador',
  'Equatorial Guinea',
  'Eritrea',
  'Estonia',
  'Ethiopia',
  'Fiji',
  'Finland',
  'France',
  'Gabon',
  'Gambia, The',
  'Georgia',
  'Germany',
  'Ghana',
  'Greece',
  'Grenada',
  'Guatemala',
  'Guinea',
  'Guinea-Bissau',
  'Guyana',
  'Haiti',
  'Honduras',
  'Hungary',
  'Iceland',
  'India',
  'Indonesia',
  'Iran',
  'Iraq',
  'Ireland',
  'Israel',
  'Italy',
  'Jamaica',
  'Japan',
  'Jordan',
  'Kazakhstan',
  'Kenya',
  'Kiribati',
  'Korea, North',
  'Korea, South',
  'Kuwait',
  'Kyrgyzstan',
  'Laos',
  'Latvia',
  'Lebanon',
  'Lesotho',
  'Liberia',
  'Libya',
  'Liechtenstein',
  'Lithuania',
  'Luxembourg',
  'Macedonia',
  'Madagascar',
  'Malawi',
  'Malaysia',
  'Maldives',
  'Mali',
  'Malta',
  'Marshall Islands',
  'Mauritania',
  'Mauritius',
  'Mexico',
  'Micronesia',
  'Moldova',
  'Monaco',
  'Mongolia',
  'Morocco',
  'Mozambique',
  'Myanmar',
  'Namibia',
  'Nauru',
  'Nepal',
  'Netherlands',
  'New Zealand',
  'Nicaragua',
  'Niger',
  'Nigeria',
  'Norway',
  'Oman',
  'Pakistan',
  'Palau',
  'Panama',
  'Papua New Guinea',
  'Paraguay',
  'Peru',
  'Philippines',
  'Poland',
  'Portugal',
  'Qatar',
  'Romania',
  'Russia',
  'Rwanda',
  'Saint Kitts and Nevis',
  'Saint Lucia',
  'Saint Vincent',
  'Samoa',
  'San Marino',
  'Sao Tome and Principe',
  'Saudi Arabia',
  'Senegal',
  'Serbia and Montenegro',
  'Seychelles',
  'Sierra Leone',
  'Singapore',
  'Slovakia',
  'Slovenia',
  'Solomon Islands',
  'Somalia',
  'South Africa',
  'Spain',
  'Sri Lanka',
  'Sudan',
  'Suriname',
  'Swaziland',
  'Sweden',
  'Switzerland',
  'Syria',
  'Taiwan',
  'Tajikistan',
  'Tanzania',
  'Thailand',
  'Togo',
  'Tonga',
  'Trinidad and Tobago',
  'Tunisia',
  'Turkey',
  'Turkmenistan',
  'Tuvalu',
  'Uganda',
  'Ukraine',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
  'Uruguay',
  'Uzbekistan',
  'Vanuatu',
  'Vatican City',
  'Venezuela',
  'Vietnam',
  'Yemen',
  'Zambia',
  'Zimbabwe'
];

let slicedArray = countries.slice(0, 10);
console.log(slicedArray);

/* 

[
  'Afghanistan',
  'Albania',
  'Algeria',
  'Andorra',
  'Angola',
  'Antigua and Barbuda',
  'Argentina',
  'Armenia',
  'Australia',
  'Austria'
]

*/ 

//#2 Find the middle country(ies) in the countries array

if(countries.length % 2 === 0){
    let middleArray = Math.floor(countries.length / 2) - 1;
    let middleArray2 = Math.floor(countries.length / 2);
    console.log(countries[middleArray]);
    console.log(countries[middleArray2]);
}else{
        let middleArray = Math.floor(countries.length / 2);
    console.log(countries[middleArray]);
}
//Lesotho

//#3 Divide the countries array into two equal arrays if it is even. If countries array is not even , one more country for the first half.

let endOfArr1 = Math.ceil(countries.length / 2);
let startOfArr2 = endOfArr1;

const arr = [];
const arr2 = [];

for(let i = 0; i < endOfArr1; i++){
    arr.push(countries[i]);
}

for(let i = startOfArr2; i < countries.length; i++){
    arr2.push(countries[i]);
}

console.log(arr.length);
console.log(arr2.length);














