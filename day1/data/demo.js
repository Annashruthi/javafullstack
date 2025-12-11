const add = (a,b) => a+b;
console.log("Arrow Add:",add(5,3));

const name = "shruthi";
console.log(`Hello ${name},welcome to ES6!`);

//ARRAY
//EXTRACT VALUES FROM ARRAYS
const nums = [100,200];
const[n1,n2]=nums;
console.log("Array Destructure:",n1,n2);

//object
const user = {id:1,uname:"shruthi"};
const {id,uname} = user;
console.log("Object Destructure:",id,uname);

//PROMISE
//REPRESENTS FUTURE VALUE
const promise = new Promise(resolve => {
    setTimeout(()=>resolve("Promise Resolved!"),1000);
});
promise.then(msg =>
    console.log("Promise:",msg));

 //ASYNC /AWAIT
 //Cleaner syntax for promises.
 const fetchData = async() => {
    const data = await promise
    console.log("Async/Await:",data);

 };
 fetchData();

 //EVENT LOOP
 //JAVASCRIPT IS SINGLE THREADED,BUT THE EVENT LOOP MANAG

 console.log("Event Loop Start");
 setTimeout(() => console.log("Timeout Executed"),0);
 console.log("Event Loop End");


 //CLOSURE
 function outer(){
    let count = 0;
    return function inner(){
        count++;
        return count;
    };
 }
 const counter =outer();
 console.log("Closure:",counter());
 console.log("Closure:",counter());

 //HOISTING
 console.log("Hoisting Example:");
 var a =50;
 console.log(a);//undefined

 const fs = require("fs");
 fs.writeFileSync("sample.txt","Hello from Node.js!");
 console.log("File created");
