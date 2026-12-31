// Exercises: Level 3

// #1 Create an object literal called personAccount. It has firstName, lastName, incomes, expenses properties and it has totalIncome, totalExpense, 
// accountInfo,addIncome, addExpense and accountBalance methods. 
// Incomes is a set of incomes and its description and expenses is a set of 
// incomes and its description.

const personAccount = {
    firstName: 'Clarence Jake',
    lastName: 'Bonilla',
    incomes: {job: 25250, allowance: 2250, OT: 5000},
    expenses: {food: 4000, utilities: 5300},
    totalIncome: function(){
        let totalInc = 0;
        for(key in this.incomes){
            totalInc+=this.incomes[key];
        }
        return totalInc;
    },
    totalExpense: function(){
        let totalExpns = 0;
        for(key in this.expenses){
            totalExpns+=this.expenses[key];
        }
        return totalExpns;
    },
    accountInfo: {
        name: 'Clarence Jake',
        balance: 50000,
        'account type': 'Savings'
    },
    addIncome: function(key, val) {
    this.incomes[key] = val;
},
    addExpense: function(key, val) {
    this.expenses[key] = val;
},
    accountBalance: function(){
       return this.accountInfo.balance - this.totalExpense() 
    }

}

personAccount.addIncome('side hustle', 3000);
personAccount.addExpense('flowers', 2500);
console.log(personAccount.incomes);
console.log(personAccount.expenses);
console.log(personAccount.accountBalance());



//#2 
// a. Imagine you are getting the above users collection from a MongoDB database. a. Create a function called signUp which allows user to add to the collection. If user exists, inform the user that he has already an account.
// b. Create a function called signIn which allows user to sign in to the application

const users = [
  {
    _id: 'ab12ex',
    username: 'Alex',
    email: 'alex@alex.com',
    password: '123123',
    createdAt: '08/01/2020 9:00 AM',
    isLoggedIn: false,
  },
  {
    _id: 'fg12cy',
    username: 'Asab',
    email: 'asab@asab.com',
    password: '123456',
    createdAt: '08/01/2020 9:30 AM',
    isLoggedIn: true,
  },
  {
    _id: 'zwf8md',
    username: 'Brook',
    email: 'brook@brook.com',
    password: '123111',
    createdAt: '08/01/2020 9:45 AM',
    isLoggedIn: true,
  },
  {
    _id: 'eefamr',
    username: 'Martha',
    email: 'martha@martha.com',
    password: '123222',
    createdAt: '08/01/2020 9:50 AM',
    isLoggedIn: false,
  },
  {
    _id: 'ghderc',
    username: 'Thomas',
    email: 'thomas@thomas.com',
    password: '123333',
    createdAt: '08/01/2020 10:00 AM',
    isLoggedIn: false,
  },
]

const randomIDgen = () =>{

const characters = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
    'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T',
    'U', 'V', 'W', 'X', 'Y', 'Z',
    'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j',
    'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't',
    'u', 'v', 'w', 'x', 'y', 'z',
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9
]; 


let maxIdNo = 6;
let id = '';

for(let i = 0; i < maxIdNo; i++){

    let random = Math.floor(Math.random() * characters.length);
    id+=characters[random];

}
    return id
};

const getTime = () =>{
    
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const day = currentDate.getDate();
    const month = currentDate.getMonth() + 1;

    const time = currentDate.toLocaleTimeString('en-US', {
    timeZone: 'Asia/Manila',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
    });

    let formatDate = `${month}/${day}/${year} ${time}`;
    
    return formatDate;
 
}



const signUp = () =>{

const userInputName = prompt('Enter your Name').toLowerCase();

let usersCount = users.length;

for(let i = 0; i < usersCount; i++){
    if(users[i].username.toLowerCase() === userInputName)
    {
        alert('this user is already exist');
        return;
    }
}

let userInputEmail = prompt('Enter your email');
let userInputPass =  prompt('Enter your password');
let isWantToLogIn = confirm('Want to Login?');

    const newUser = {
        _id: randomIDgen(),
        username: userInputName,
        email: userInputEmail,
        password: userInputPass,
        createdAt: getTime(),
        isLoggedIn: isWantToLogIn
    };

    users.push(newUser);
}

const signIn = () => {
    const askUserInput = prompt('Enter your username').toLowerCase();
 
    let usersCount = users.length;
    let isUserExist = false;

    for(let i = 0; i < usersCount; i++){

        if(users[i].username.toLowerCase() === askUserInput)
        {   
            isUserExist = true;
            
     
            const askUserPass =  prompt('Enter your password');
            
                if(users[i].password === askUserPass){
                    users[i].isLoggedIn = true;
                    alert('Login successfully');
                    return;
                }else{
                    alert('Login Failed');
                    return;
                }
        }

    }

            if (!isUserExist) {
            alert('User doesn\'t exist');
        }
}

signUp();
signIn();

// #3 The products array has three elements and each of 
// them has six properties. 
// a. Create a function called rateProduct which rates the product

const products = [
  {
    _id: 'eedfcf',
    name: 'mobile phone',
    description: 'Huawei Honor',
    price: 200,
    ratings: [
      { userId: 'fg12cy', rate: 5 },
      { userId: 'zwf8md', rate: 4.5 },
    ],
    likes: [],
  },
  {
    _id: 'aegfal',
    name: 'Laptop',
    description: 'MacPro: System Darwin',
    price: 2500,
    ratings: [],
    likes: ['fg12cy'],
  },
  {
    _id: 'hedfcg',
    name: 'TV',
    description: 'Smart TV:Procaster',
    price: 400,
    ratings: [{ userId: 'fg12cy', rate: 5 }],
    likes: ['fg12cy'],
  },
]


const getUser = () =>{

   const userNameInput = prompt('Enter your username');
   let usersCount = users.length;
   let userExist = false;
   
   for(let i = 0; i < usersCount; i++){

      if(users[i].username === userNameInput){
         let userID = users[i]._id; 
         userExist = true;
         rateProducts(userID);
         break;
      }
   }
      if(!userExist){
         alert('this user doesn\'t exist');
      }
}

const rateProducts = (userID) =>{
    
    const rateProductInput = prompt('Enter the product you want to product');
    let productCount = products.length;
    let productExist = false;

    for(let i = 0; i < productCount; i++){
        if(products[i].name === rateProductInput){
            productExist = true;
            const ratings = Number(prompt('Enter your ratings'));
            products[i].ratings.push({userId: userID, rate: ratings})
            break;
        }
    }

     if(!productExist){
         alert('this product doesn\'t exist');
      }

}

getUser();
console.log(products);

//#3 b. Create a function called averageRating which calculate the average rating of a product

const averageRating = () =>{
    
    let productCount = products.length

    for(let i = 0; i < productCount; i++){

        if(products[i].ratings.length === 0){
            console.log(`${products[i].name} doesn\'t have rating\n=================`);
            continue;
        }
        const rateCount = products[i].ratings.length
        let average = products[i].ratings.reduce((acc, curr) => acc + curr.rate, 0) / rateCount
        console.log(`Product: ${products[i].name} \nAverage ${average} \n=================`);
    }

}
averageRating();

//#4 Create a function called likeProduct. This function will helps to like to the product if it is not liked and remove like if it was liked.

const getUsers = () =>{

   const userNameInput = prompt('Enter your username');
   let usersCount = users.length;
   let userExist = false;
   
   for(let i = 0; i < usersCount; i++){

      if(users[i].username === userNameInput){
         let userID = users[i]._id; 
         userExist = true;
         likeProduct(userID);
         break;
      }
   }
      if(!userExist){
         alert('this user doesn\'t exist');
      }
}

const likeProduct = (userID) =>{
    
    const likeProductInput = prompt('Enter the product that you like');
    let productCount = products.length;
    let productExist = false;

    for(let i = 0; i < productCount; i++){

        if(products[i].name === likeProductInput){
            productExist = true;
            if(products[i].likes.includes(userID)){
                const likeIndex = products[i].likes.indexOf(userID);
                products[i].likes.splice(likeIndex, 1)
            }else{
                products[i].likes.push(userID);
            }
            break;
        }
    }

     if(!productExist){
         alert('this product doesn\'t exist');
      }

}

getUsers();
console.log(products);










