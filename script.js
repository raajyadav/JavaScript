// const accountId = 123233;
// let accountEmail = "raj@gmail.com";
// var accountPassword = "12345";
// accountCity = "Banglore";

// // accountId = 2323;
// accountEmail = "rj@gmail.com"
// accountPassword = "33333"
// // let accountEmail = "raj";
// var accountPassword = "343434"
// console.table([accountId, accountEmail,accountPassword, accountCity])
// console.log(typeof int);

// // types of Datatypes
// // Primitive datatype
//  int
//  Number
//  undefined
//  Boolean
//  String
//  BigInt

// //  Non-Primitive
// Object

// Conversion
// let num = "122333ds"
// let isNum = Number(num)
// console.log(num)
// console.log(isNum)
// console.log(typeof num);
// console.log(typeof isNum)

// let isLogIn = 0
// let booleanIsLoggedIn = Boolean(isLogIn)
// console.log(booleanIsLoggedIn)
// console.log(isLogIn);

// let gameNum = 25;
// let userNum = prompt("Guess the game number");

// while (userNum  != gameNum){
//    userNum = prompt("You have enter wrong number . Guess again");;

// }
// console.log("Congratulation ! You have entered the right number")

// String
// let str = "Raj Yadav";
// let str2 = "Bholahi"

// // console.log(str);
// // console.log(str.length);
// // console.log(str2);
// // console.log(str2.length)
// // console.log(str.toUpperCase);
// console.log(str.toLowerCase);
// console.log(str[4]);

// backtick or template Literal ${}-> String Interpolation
// let obj1 = {
//    item: "pen",
//    price: 10,
//    color: 'Red',

// };

// let output = `the cost of ${obj1.item} is ${obj1.price}  and color is ${obj1.color}`;
// console.log(output);

// let str = "Raj Yadav";

// str = str.toUpperCase();
// console.log(str);
// console.log(str.toUpperCase());
// console.log(str.trim()) //-->it is used to eliminate white space from start and end
// console.log(str.toLowerCase());

// let str = "01234567";
// let str2 = "Hello"
// console.log(str);
// console.log(str.slice(1,4));
// console.log(str2.slice(1));

// concate
// let str1 = "raj";
// let str2 = "yadav";
// let res = str1.concat(str2);
// console.log(res)

// replace
//   let str = "hellollollo";
//   console.log(str.replace("h","y"));
//   console.log(str.replace("hel","bel"));
//   console.log(str.replaceAll("llo","raj"));

// charAt  and replace
// let str = "iLove Nepal";
// console.log(str.charAt(6))

// let str2 = "rajYadav";
// str2 = str2.replace("raj","RAJ")
// console.log(str2);

// ARRAY
// let marks = [10, 30, 15,30 ,40 ,80 ,60];
// // marks[0] = 20;
// // console.log(marks)
// // console.log(marks.length);
// // console.log(marks[1]);

// for(let idx = 0; idx<marks.length;idx++){
//     console.log(marks[idx])
// }

//let heroes = ["thor","saktiman","balck panther","spider man"]
// // console.log(heroes)
// // console.log(heroes.length);

// // for loop
// for(let idx = 0;idx<heroes.length;idx++){
//     console.log(heroes[idx])
// }

// for-of loop
// for(let ele of heroes){
//     console.log(ele)
// }

// let cities = ["Delhi", "Noida", "Gurgaon","Amritsar"]
// for(let city of cities){
//     // console.log(city.toUpperCase())
//     // console.log(city.toLowerCase())
// }

// let marks = [85,99,33,22,77,44,]
// let total = 1;
// for(let i = 0; i<marks.length;i++){
//      total = (i + marks)/marks;
//     console.log(total);

// }

// let arr = [1, 2, 3, 4, 5, 6];
// arr.push(7); //it add value in array in last index
// arr.push(8)
// arr.pop()    / it remove value from last index

// arr.unshift(8) // it add digit in first index
// arr.shift()  //it removes first digit
// console.log(arr.includes(9));
// console.log(arr.indexOf(3));

// const newArr = arr.join()
// console.log(arr);
// console.log(typeof newArr);

// slice,splice
// console.log("A", arr)

// const newArr1 = arr.slice(1,3);

// console.log(newArr1);
// console.log("B", arr);

// const newArr2 = arr.splice(1,3); //splice remove from main arrays
// console.log(arr);

// console.log(newArr2);

// let marvel_heroes = ["Thor", "Ironman", "Spiderman"];
// let dc_heroes = ["Superman", "Batman", "Flash"];

// marvel_heroes.push(dc_heroes);
// console.log(marvel_heroes);
// console.log(marvel_heroes[3]);

// const allHero = marvel_heroes.concat(dc_heroes);
// console.log(allHero);

// const all_new_heroes = [...marvel_heroes, ...dc_heroes];// spreadd operatot -> it work on multiple array to cancate
// console.log(all_new_heroes);

// console.log(Array.isArray("Raj"));
// console.log(Array.from("Raj")); // from-> it change string into array form

// let score1 = 100;
// let score2 = 200;
// let score3 = 300;

// console.log(Array.of(score1, score2, score3));  //Of-> it make array from multiply variable

// Object
// object literals

// let mySymbol = Symbol("keys1")

// let user = {
//     name: "Raj",
//     "full name": "Raj Yadav",
//     gmail: "raj@gmail.com",
//     [mySymbol]:"myKey1",
//     age: 19,
//     location:"Noida",
//     lastLoginDays: ["Monday","Friday"]
// }

// console.log(user.name);
// console.log(user["full name"]);
// console.log(user[mySymbol]);
// console.log(user["name"]);

// user.gmail = "pawan@gmail.com";
// console.log(user);
// Object.freeze(user)  // it stop to update or override object values
// user.gmail = "kishan@gmail.com";
// console.log(user);

// user.greeting = function () {
//     console.log("Hello JS user");
// }
// user.greetingTwo = function () {
//     console.log(`Hello JS user, ${this.name}`);

// }

// console.log(user.greeting());
// console.log(user.greetingTwo())

// object ->singleton

// let regularUser = {
//     email: "raj@gmail.com",
//     fullname: {
//          username: {
//              firstname:"Raj",
//              lastname: "Yadav",
//          }
//     }
// }

// console.log(regularUser.email);
// console.log((regularUser.fullname.username.firstname));

// const obj1 = { 1: "a", 2: "b" };
// const obj2 = { 3: "c", 4: "d" };
// const obj3 = { 5: "e", 6: "f" };

// const obj4 = Object.assign({}, obj1, obj2, obj3);
// console.log(obj4);

// const obj4 = {...obj1,...obj2,...obj3}
// console.log(obj4);

// const tinderUser = new Object()

// const tinderUser = {}
// tinderUser.id = "123abc"
// tinderUser.name = "Harry"
// tinderUser.isLoggedIn = false

// console.log(tinderUser);
// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));
// // console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty('id'));

// Object De-structureing

// const course = {
//     coursename: "Js in hindi",
//     price: "999",
//     courseInstructor:"Raj"
// }

// console.log(course.courseInstructor);

// const {courseInstructor: instructor} = course;
// const{price} = course;
// const{coursename:cname} = course;

// console.log(instructor);
// console.log(price);
// console.log(cname);

// Function
// function addTwoNumber(number1, number2){
//     let result = number1 + number2;
//     console.log(result);

// }

// addTwoNumber(2,4)

// function addTwonumber(number1 , number2){
//     let result = number1 + number2
//     return result
// }
// let result = addTwonumber(4,5)
// console.log(result);

// function addTwoNumber(number1, number2) {
//     return number1 + number2
// }
// let sum = addTwoNumber(7,6)
// console.log("Result is :",sum);

// function LoginUserMessage(username){
//     return `The ${username} is Just loginIn`
// }
// console.log(LoginUserMessage("Raj"));

// function LoginUserMessage(username = "Raj" ){
//     if(username === undefined){
//         console.log("Please enter the username");
//        return
//     }
//     return `${username} is just loggedIn`
// }
// console.log(LoginUserMessage("Sam"));

// function calculateCartPrice(val1,val2,...num1){      // ... tripe dot is used to take multiple input
//   return num1
// }
// console.log(calculateCartPrice(10,200,400,500,600));

// const user = {
//     username: "raj",
//     price:999
// }

// function handleObject(anyobject) {
//     console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);

// }

// // console.log(handleObject(user));
// console.log(handleObject({
//     username:"raju",
//     price:99
// }));

// const myNewArray = [100, 200, 300, 400, 500]

// function getSecondValue(getArray){
//    return getArray[1]
// }

// console.log(getSecondValue(myNewArray));

// This and Arrow function

// const user = {
//     username: "Raj",
//     email: "raj@gmail.com",

//     welcomeMessage: function (){
//        console.log(`${this.username} welcome to website`);
//        console.log(this);

//     }
// }
// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);

// function chai(){
//     username: "RAJ"
//     console.log(this.username);

// }

// chai();

// const chai = function(){
//     username:"raj"
//     console.log(this.username);

// }
// chai()

// Arrow function
// const chai = () =>{
//      username: "raj"
//     console.log(this.username);

// }
// chai()

// const addTwo = (num1, num2) => {
//   return num1+num2
// }

// console.log(addTwo(2,8));

// const addTwo = (num1 ,num2 ) => num1+num2
// console.log(addTwo(4,3));

// const addTwo = (num1 ,num2 ) => (num1+num2)
// console.log(addTwo(4,3));
// const addTwo = (num1, num2) => ({username:"raj"})
// console.log(addTwo(2,3));

// Immediately Invoked Function Expression

// (function chai(){
//     // named IIFE
//   console.log(`DB IS CONNECTED`);

// })();

// ( (name) =>{
//     console.log(`DB IS CONNECTED 2 ${name} `);

// })("raj")

// Loop
// for-of loop :- it only used for array

// const arr = [10, 20, 30 ,40, 50];

// for (const num of arr) {
//  console.log(num);

// }

// const greetings = "Hello JavaScript"

// for (const greet of greetings) {
//   console.log(`Each charaacter is ${greet}`);

// }

const map = new Map();
map.set("np", "Nepal");
map.set("in", "India");
map.set("fr", "Franch");
map.set("in", "India");

// console.log(map);  //it print in array

// for (const [key, value] of map) {
//   console.log(key, ":- ", value);  // it print seperate value like key, value

// }

// const myObj = {
//   game1: "superman",
//   game2: "spiderman"
// }
// for (const [key, value] of object) {
//   console.log(key, ":- ", value);

// }
// //  Note :- For-of loop is not work for Object

// for-in loop :- it used for both array and object

// const myObject = {
//   js:"JavaScript",
//   cpp:"c++",
//   rb:"rubby",
// }
// for (const key in myObject) {
//   // console.log(myObject[key]);
// console.log(`${key} is shortcut key for ${myObject[key]}`);

// }

// const myArr = [10, 20, 30, 49, 59]
// for (const key in myArr) {
//  console.log(myArr[key]);

// }

// for-each loop
const coding = ["ruby", "java", "JavaScript", "python", "cpp"];

// coding.forEach( function (item){
//   console.log(item);

// })

// coding.forEach( (value) =>{     // call-back function
//   console.log(value);

// })

// function printMe(item) {
// console.log(item);

// }
// coding.forEach(printMe)

// coding.forEach( (value, index, arr) =>{
// console.log(value,index,arr);

// })

// const myCoding = [
//   {
//     languageName:"java",
//     languageFileName:"java"
//   },
//   {
//     languageName:"JavaScript",
//     languageFileName:"js"
//   },
//   {
//     languageName:"Python",
//     languageFileName:"py"
//   }

// ]

// myCoding.forEach( (value) =>{
//   // console.log(value.languageFileName);
//   console.log(value.languageName);

// })

// const myArr = [
//   {
//     id: 1,
//     name: "Leanne Graham",
//     username: "Bret",
//     email: "Sincere@april.biz",
//     address: {
//       street: "Kulas Light",
//       suite: "Apt. 556",
//       city: "Gwenborough",
//       zipcode: "92998-3874",
//       geo: {
//         lat: "-37.3159",
//         lng: "81.1496",
//       },
//     },
//   },
// ];

// myArr.forEach((value) => {
//   console.log(value.username);
//   console.log(value.address.city);
//   console.log(value.email);
  
// });

// const myObj = [
//   {
//     "id": 1,
//     "name": "Leanne Graham",
//     "username": "Bret",
//     "email": "Sincere@april.biz",
//     "address": {
//       "street": "Kulas Light",
//       "suite": "Apt. 556",
//       "city": "Gwenborough",
//       "zipcode": "92998-3874",
//       "geo": {
//         "lat": "-37.3159",
//         "lng": "81.1496"
//       }
//     },
//     "phone": "1-770-736-8031 x56442",
//     "website": "hildegard.org",
//     "company": {
//       "name": "Romaguera-Crona",
//       "catchPhrase": "Multi-layered client-server neural-net",
//       "bs": "harness real-time e-markets"
//     }
//   },
//   {
//     "id": 2,
//     "name": "Ervin Howell",
//     "username": "Antonette",
//     "email": "Shanna@melissa.tv",
//     "address": {
//       "street": "Victor Plains",
//       "suite": "Suite 879",
//       "city": "Wisokyburgh",
//       "zipcode": "90566-7771",
//       "geo": {
//         "lat": "-43.9509",
//         "lng": "-34.4618"
//       }
//     },
//     "phone": "010-692-6593 x09125",
//     "website": "anastasia.net",
//     "company": {
//       "name": "Deckow-Crist",
//       "catchPhrase": "Proactive didactic contingency",
//       "bs": "synergize scalable supply-chains"
//     }
//   },
//   {
//     "id": 3,
//     "name": "Clementine Bauch",
//     "username": "Samantha",
//     "email": "Nathan@yesenia.net",
//     "address": {
//       "street": "Douglas Extension",
//       "suite": "Suite 847",
//       "city": "McKenziehaven",
//       "zipcode": "59590-4157",
//       "geo": {
//         "lat": "-68.6102",
//         "lng": "-47.0653"
//       }
//     },
//     "phone": "1-463-123-4447",
//     "website": "ramiro.info",
//     "company": {
//       "name": "Romaguera-Jacobson",
//       "catchPhrase": "Face to face bifurcated interface",
//       "bs": "e-enable strategic applications"
//     }
//   },
//   {
//     "id": 4,
//     "name": "Patricia Lebsack",
//     "username": "Karianne",
//     "email": "Julianne.OConner@kory.org",
//     "address": {
//       "street": "Hoeger Mall",
//       "suite": "Apt. 692",
//       "city": "South Elvis",
//       "zipcode": "53919-4257",
//       "geo": {
//         "lat": "29.4572",
//         "lng": "-164.2990"
//       }
//     },
//     "phone": "493-170-9623 x156",
//     "website": "kale.biz",
//     "company": {
//       "name": "Robel-Corkery",
//       "catchPhrase": "Multi-tiered zero tolerance productivity",
//       "bs": "transition cutting-edge web services"
//     }
//   },
//   {
//     "id": 5,
//     "name": "Chelsey Dietrich",
//     "username": "Kamren",
//     "email": "Lucio_Hettinger@annie.ca",
//     "address": {
//       "street": "Skiles Walks",
//       "suite": "Suite 351",
//       "city": "Roscoeview",
//       "zipcode": "33263",
//       "geo": {
//         "lat": "-31.8129",
//         "lng": "62.5342"
//       }
//     },
//     "phone": "(254)954-1289",
//     "website": "demarco.info",
//     "company": {
//       "name": "Keebler LLC",
//       "catchPhrase": "User-centric fault-tolerant solution",
//       "bs": "revolutionize end-to-end systems"
//     }
//   },
//   {
//     "id": 6,
//     "name": "Mrs. Dennis Schulist",
//     "username": "Leopoldo_Corkery",
//     "email": "Karley_Dach@jasper.info",
//     "address": {
//       "street": "Norberto Crossing",
//       "suite": "Apt. 950",
//       "city": "South Christy",
//       "zipcode": "23505-1337",
//       "geo": {
//         "lat": "-71.4197",
//         "lng": "71.7478"
//       }
//     },
//     "phone": "1-477-935-8478 x6430",
//     "website": "ola.org",
//     "company": {
//       "name": "Considine-Lockman",
//       "catchPhrase": "Synchronised bottom-line interface",
//       "bs": "e-enable innovative applications"
//     }
//   },
//   {
//     "id": 7,
//     "name": "Kurtis Weissnat",
//     "username": "Elwyn.Skiles",
//     "email": "Telly.Hoeger@billy.biz",
//     "address": {
//       "street": "Rex Trail",
//       "suite": "Suite 280",
//       "city": "Howemouth",
//       "zipcode": "58804-1099",
//       "geo": {
//         "lat": "24.8918",
//         "lng": "21.8984"
//       }
//     },
//     "phone": "210.067.6132",
//     "website": "elvis.io",
//     "company": {
//       "name": "Johns Group",
//       "catchPhrase": "Configurable multimedia task-force",
//       "bs": "generate enterprise e-tailers"
//     }
//   },
//   {
//     "id": 8,
//     "name": "Nicholas Runolfsdottir V",
//     "username": "Maxime_Nienow",
//     "email": "Sherwood@rosamond.me",
//     "address": {
//       "street": "Ellsworth Summit",
//       "suite": "Suite 729",
//       "city": "Aliyaview",
//       "zipcode": "45169",
//       "geo": {
//         "lat": "-14.3990",
//         "lng": "-120.7677"
//       }
//     },
//     "phone": "586.493.6943 x140",
//     "website": "jacynthe.com",
//     "company": {
//       "name": "Abernathy Group",
//       "catchPhrase": "Implemented secondary concept",
//       "bs": "e-enable extensible e-tailers"
//     }
//   },
//   {
//     "id": 9,
//     "name": "Glenna Reichert",
//     "username": "Delphine",
//     "email": "Chaim_McDermott@dana.io",
//     "address": {
//       "street": "Dayna Park",
//       "suite": "Suite 449",
//       "city": "Bartholomebury",
//       "zipcode": "76495-3109",
//       "geo": {
//         "lat": "24.6463",
//         "lng": "-168.8889"
//       }
//     },
//     "phone": "(775)976-6794 x41206",
//     "website": "conrad.com",
//     "company": {
//       "name": "Yost and Sons",
//       "catchPhrase": "Switchable contextually-based project",
//       "bs": "aggregate real-time technologies"
//     }
//   },
//   {
//     "id": 10,
//     "name": "Clementina DuBuque",
//     "username": "Moriah.Stanton",
//     "email": "Rey.Padberg@karina.biz",
//     "address": {
//       "street": "Kattie Turnpike",
//       "suite": "Suite 198",
//       "city": "Lebsackbury",
//       "zipcode": "31428-2261",
//       "geo": {
//         "lat": "-38.2386",
//         "lng": "57.2232"
//       }
//     },
//     "phone": "024-648-3804",
//     "website": "ambrose.net",
//     "company": {
//       "name": "Hoeger LLC",
//       "catchPhrase": "Centralized empowering task-force",
//       "bs": "target end-to-end models"
//     }
//   }
// ]

// myObj.forEach( (item) =>{
// console.log(item.username);
// console.log(item.name);


// })

// const values = coding.forEach( (items)=>{{
// // console.log(items);
// return items;
// }})
// console.log(values);

// Filter  :- It return boolean value like used for like if we need greater than some number it return true,  
const arr = [1,2,3,4,5,6,7,8,9]

// const newArr = arr.filter( (value) => {
//   return value > 4;
// })

// console.log(newArr);

//  same pragram using for-each //note:- it is difficult using for each so we recomend filter

// const arr1 = []
// arr.forEach( (num) => {
//   if (num > 4){
//     arr1.push(num)
//   }

// })

// console.log(arr1);

const myObj = [
  {
    "id": 1,
    "name": "Leanne Graham",
    "username": "Bret",
    "email": "Sincere@april.biz",
    "address": {
      "street": "Kulas Light",
      "suite": "Apt. 556",
      "city": "Gwenborough",
      "zipcode": "92998-3874",
      "geo": {
        "lat": "-37.3159",
        "lng": "81.1496"
      }
    },
    "phone": "1-770-736-8031 x56442",
    "website": "hildegard.org",
    "company": {
      "name": "Romaguera-Crona",
      "catchPhrase": "Multi-layered client-server neural-net",
      "bs": "harness real-time e-markets"
    }
  },
  {
    "id": 2,
    "name": "Ervin Howell",
    "username": "Antonette",
    "email": "Shanna@melissa.tv",
    "address": {
      "street": "Victor Plains",
      "suite": "Suite 879",
      "city": "Wisokyburgh",
      "zipcode": "90566-7771",
      "geo": {
        "lat": "-43.9509",
        "lng": "-34.4618"
      }
    },
    "phone": "010-692-6593 x09125",
    "website": "anastasia.net",
    "company": {
      "name": "Deckow-Crist",
      "catchPhrase": "Proactive didactic contingency",
      "bs": "synergize scalable supply-chains"
    }
  },
  {
    "id": 3,
    "name": "Clementine Bauch",
    "username": "Samantha",
    "email": "Nathan@yesenia.net",
    "address": {
      "street": "Douglas Extension",
      "suite": "Suite 847",
      "city": "McKenziehaven",
      "zipcode": "59590-4157",
      "geo": {
        "lat": "-68.6102",
        "lng": "-47.0653"
      }
    },
    "phone": "1-463-123-4447",
    "website": "ramiro.info",
    "company": {
      "name": "Romaguera-Jacobson",
      "catchPhrase": "Face to face bifurcated interface",
      "bs": "e-enable strategic applications"
    }
  },
  {
    "id": 4,
    "name": "Patricia Lebsack",
    "username": "Karianne",
    "email": "Julianne.OConner@kory.org",
    "address": {
      "street": "Hoeger Mall",
      "suite": "Apt. 692",
      "city": "South Elvis",
      "zipcode": "53919-4257",
      "geo": {
        "lat": "29.4572",
        "lng": "-164.2990"
      }
    },
    "phone": "493-170-9623 x156",
    "website": "kale.biz",
    "company": {
      "name": "Robel-Corkery",
      "catchPhrase": "Multi-tiered zero tolerance productivity",
      "bs": "transition cutting-edge web services"
    }
  },
  {
    "id": 5,
    "name": "Chelsey Dietrich",
    "username": "Kamren",
    "email": "Lucio_Hettinger@annie.ca",
    "address": {
      "street": "Skiles Walks",
      "suite": "Suite 351",
      "city": "Roscoeview",
      "zipcode": "33263",
      "geo": {
        "lat": "-31.8129",
        "lng": "62.5342"
      }
    },
    "phone": "(254)954-1289",
    "website": "demarco.info",
    "company": {
      "name": "Keebler LLC",
      "catchPhrase": "User-centric fault-tolerant solution",
      "bs": "revolutionize end-to-end systems"
    }
  },
  {
    "id": 6,
    "name": "Mrs. Dennis Schulist",
    "username": "Leopoldo_Corkery",
    "email": "Karley_Dach@jasper.info",
    "address": {
      "street": "Norberto Crossing",
      "suite": "Apt. 950",
      "city": "South Christy",
      "zipcode": "23505-1337",
      "geo": {
        "lat": "-71.4197",
        "lng": "71.7478"
      }
    },
    "phone": "1-477-935-8478 x6430",
    "website": "ola.org",
    "company": {
      "name": "Considine-Lockman",
      "catchPhrase": "Synchronised bottom-line interface",
      "bs": "e-enable innovative applications"
    }
  },
  {
    "id": 7,
    "name": "Kurtis Weissnat",
    "username": "Elwyn.Skiles",
    "email": "Telly.Hoeger@billy.biz",
    "address": {
      "street": "Rex Trail",
      "suite": "Suite 280",
      "city": "Howemouth",
      "zipcode": "58804-1099",
      "geo": {
        "lat": "24.8918",
        "lng": "21.8984"
      }
    },
    "phone": "210.067.6132",
    "website": "elvis.io",
    "company": {
      "name": "Johns Group",
      "catchPhrase": "Configurable multimedia task-force",
      "bs": "generate enterprise e-tailers"
    }
  },
  {
    "id": 8,
    "name": "Nicholas Runolfsdottir V",
    "username": "Maxime_Nienow",
    "email": "Sherwood@rosamond.me",
    "address": {
      "street": "Ellsworth Summit",
      "suite": "Suite 729",
      "city": "Aliyaview",
      "zipcode": "45169",
      "geo": {
        "lat": "-14.3990",
        "lng": "-120.7677"
      }
    },
    "phone": "586.493.6943 x140",
    "website": "jacynthe.com",
    "company": {
      "name": "Abernathy Group",
      "catchPhrase": "Implemented secondary concept",
      "bs": "e-enable extensible e-tailers"
    }
  },
  {
    "id": 9,
    "name": "Glenna Reichert",
    "username": "Delphine",
    "email": "Chaim_McDermott@dana.io",
    "address": {
      "street": "Dayna Park",
      "suite": "Suite 449",
      "city": "Bartholomebury",
      "zipcode": "76495-3109",
      "geo": {
        "lat": "24.6463",
        "lng": "-168.8889"
      }
    },
    "phone": "(775)976-6794 x41206",
    "website": "conrad.com",
    "company": {
      "name": "Yost and Sons",
      "catchPhrase": "Switchable contextually-based project",
      "bs": "aggregate real-time technologies"
    }
  },
  {
    "id": 10,
    "name": "Clementina DuBuque",
    "username": "Moriah.Stanton",
    "email": "Rey.Padberg@karina.biz",
    "address": {
      "street": "Kattie Turnpike",
      "suite": "Suite 198",
      "city": "Lebsackbury",
      "zipcode": "31428-2261",
      "geo": {
        "lat": "-38.2386",
        "lng": "57.2232"
      }
    },
    "phone": "024-648-3804",
    "website": "ambrose.net",
    "company": {
      "name": "Hoeger LLC",
      "catchPhrase": "Centralized empowering task-force",
      "bs": "target end-to-end models"
    }
  }
]

// const arr2 = myObj.filter( (value) => value.id === 2) 
// console.log(arr2);
 
// const arr3 = myObj.filter( (value) => value.address.city === "South Christy")
// console.log(arr3);

// Map  :- It is used for modification like we can add number in arrays . it work on full arrays
const myArr = [1,2,3,4,5,6,7,8,9]
// const add = myArr.map( (value) => value + 10)  // it gives return value so first we need variable to store
// // const add1 = myArr.map( (value) => {return value + 10}) // we have to provide return keyword if we write in braces {}

// console.log(add);

// const chaining = myArr     // Chaining 
//                 .map( (value) => value + 10)
//                 .map( (value) => value * 10)
//                 .filter( (value) => value > 150)
// console.log(chaining);

// Reduce:- It is used to reduce the value, like if we want add shoping card bill. it add all the item price .It take two value in arguments

// const myNums = [1,2,3]
// let myTotals = myNums.reduce( function (acc,curval)  {
//   console.log(`acc:${acc} and curval:${curval}`);
  
//    return acc + curval;
// } ,1)

// console.log(myTotals);

// let myTotals = myNums.reduce( (acc,curval) => acc + curval,2)
// console.log(myTotals);

// const shopingCart = [
//   {
//     itemName:"js course",
//     price:2999
//   },
//   {
//     itemName:"py course",
//     price: 899
//   },
//   {
//     itemName:"Data Science course",
//     price:3999
//   },
// ]

// const myTotals = shopingCart.reduce( (acc, item) => acc + item.price,0)
// console.log(myTotals);

// DOM :- Document Object Model 

// const temoList = document.querySelectorAll('li')
// undefined
// temoList
// NodeList(3) [li, li, li]0: li1: li2: lilength: 3[[Prototype]]: NodeList
// tempList.style.color = 'green'

// TEMPORARY
// 0
// tempList[0].style.color = 'green'

// const tempList = document.querySelectorAll('li')
// undefined
// templist
// VM7581:1 Uncaught ReferenceError: templist is not defined
//     at <anonymous>:1:1
// (anonymous) @ VM7581:1Understand this error
// tempList
// NodeList(3) [li, li, li]
// tempList[0].style.color='green'
// 'green'
// tempList[1].style.color='red'
// 'red'
// tempList.style.color='blue'
// VM8055:1 Uncaught TypeError: Cannot set properties of undefined (setting 'color')
//     at <anonymous>:1:21
// (anonymous) @ VM8055:1Understand this error
// tempList[2].style.color='blue'
// 'blue'
// tempList[1].stlye.backgroundColor = 'pink'
// VM8413:1 Uncaught TypeError: Cannot set properties of undefined (setting 'backgroundColor')
//     at <anonymous>:1:35
// (anonymous) @ VM8413:1Understand this error
// tempList.forEach( function (li){})
// undefined
// tempList.forEach( function (li) {
//     li.style.backgroundColor='green'
// })
// undefine

// HTMLCollection :- It is used convert into array then apply array properties like map, for-each

// const tempList = document.getElementsByClassName('item')
// undefined
// tempList
// HTMLCollection(4) [li.item, li.item, li.item, li.item]
// Array.from(tempList)
// (4) [li.item, li.item, li.item, li.item]0: li.item1: li.item2: li.item3: li.itemlength: 4[[Prototype]]: Array(0)at: ƒ at()concat: ƒ concat()constructor: ƒ Array()copyWithin: ƒ copyWithin()entries: ƒ entries()every: ƒ every()fill: ƒ fill()filter: ƒ filter()find: ƒ find()findIndex: ƒ findIndex()findLast: ƒ findLast()findLastIndex: ƒ findLastIndex()flat: ƒ flat()flatMap: ƒ flatMap()forEach: ƒ forEach()includes: ƒ includes()indexOf: ƒ indexOf()join: ƒ join()keys: ƒ keys()lastIndexOf: ƒ lastIndexOf()length: 0map: ƒ map()pop: ƒ pop()push: ƒ push()reduce: ƒ reduce()reduceRight: ƒ reduceRight()reverse: ƒ reverse()shift: ƒ shift()slice: ƒ slice()some: ƒ some()sort: ƒ sort()splice: ƒ splice()toLocaleString: ƒ toLocaleString()toReversed: ƒ toReversed()toSorted: ƒ toSorted()toSpliced: ƒ toSpliced()toString: ƒ toString()unshift: ƒ unshift()values: ƒ values()with: ƒ with()Symbol(Symbol.iterator): ƒ values()Symbol(Symbol.unscopables): {at: true, copyWithin: true, entries: true, fill: true, find: true, …}[[Prototype]]: Object
// const myConvertedArray = Array.from(tempList)
// undefined
// myConvertedArray
// (4) [li.item, li.item, li.item, li.item]0: li.item1: li.item2: li.item3: li.itemlength: 4[[Prototype]]: Array(0)
// myConvertedArray.forEach( function(li) {
//  li.style.color = 'green'   
// })
// undefined

// const myH2 = document.querySelectorAll('.mw-heading')
// NodeList(57) [div.mw-heading.mw-heading2, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading2, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading4, div.mw-heading.mw-heading4, div.mw-heading.mw-heading3, div.mw-heading.mw-heading4, div.mw-heading.mw-heading4, div.mw-heading.mw-heading4, div.mw-heading.mw-heading3, div.mw-heading.mw-heading4, div.mw-heading.mw-heading4, div.mw-heading.mw-heading3, div.mw-heading.mw-heading4, div.mw-heading.mw-heading4, div.mw-heading.mw-heading3, div.mw-heading.mw-heading4, div.mw-heading.mw-heading4, div.mw-heading.mw-heading4, div.mw-heading.mw-heading4, div.mw-heading.mw-heading5, div.mw-heading.mw-heading5, div.mw-heading.mw-heading3, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading3, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2]
// myH2[2].style.color='red'
// 'red'
// myH2[3].style.color='green'
// 'green'
// myH2.forEach(function(li){
//    li.style.color='blue' 
// })
// undefined
// myH2.forEach(function(li){
//     li.style.color='green';
//     li.style.backgroundColor='red';
//     li.style.padding='20px';
//     li.style.borderRadius='20px'
  //  li.innerText = 'Raj Yadav'
// })
// undefined
// })
// undefined
// ﻿

// const parent =document.querySelector('.parent')
// console.log(parent);
// console.log(parent.children);
// console.log(parent.children[1]);
// console.log(parent.children[1].innerHTML);
// for (let i = 0; i< parent.children.length; i++) {
//           console.log(parent.children[i].innerHTML);
          
//   }
// parent.children[1].style.color="green"
// parent.children[2].style.backgroundColor= "skyblue";
// parent.children[2].style.padding="10px";
// parent.children[2].style.borderRadius="10px";

// const dayOne = document.querySelector('.day');
// console.log(dayOne);
// console.log(dayOne.parentElement);
// console.log(dayOne.nextElementSibling);

const div = document.createElement('div')
console.log(div);
div.className = "main";
div.id = Math.round(Math.random() * 10 + 1);
div.setAttribute("title", "generated title")
div.style.backgroundColor = "green";
div.style.padding= "12px";
// div.innerText= "Chai with Code";
const addText = document.createTextNode("Chai with code")
div.appendChild(addText)

document.body.appendChild(div)
console.log("Hello");
