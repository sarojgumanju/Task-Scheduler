// const users = [
//     {name: "Saroj", age:"22"},
//     {name: "ujjwal", age:"21"},
//     {name: "akash", age:"19"}

// ];

// const adultName = users
//     .filter(user => user.age>=20)
//     .map(user => user.name);

//     console.log(adultName);

// const numbers = [1,2,3,4];
// const doubled = numbers.map(num => num*2);
// console.log(doubled);

// const even = numbers.filter(num => num%2 === 0);
// console.log(even);

// const sum = numbers.reduce((total, num) => total + num, 0);
// console.log(sum);

// const person = {
//     name : "Saroj",
//     age : 21,
//     country : "Nepal"
// };

// for(let k in person){
//     console.log(k, person[k]);
// }

// const fruits = [
//     "banana", "apple"
// ];
// for(let f of fruits){
//     console.log(f);
// }

// function greeting(name){
//     console.log("Hello " + name);
// }

// function user(greeting){
//     const name = "Saroj";
//     greeting(name);
// }

// user(greeting);

const fruits = ["apple", "banana", "mango"];
fruits.forEach((fruit,index) => {
    console.log(index + ":" + fruit);
})