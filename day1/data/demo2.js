const fs = require("fs");
 fs.writeFileSync("sample.txt","Hello from Node.js!");
 console.log("File created");

 async function fetchUsers(){

    const response = await fetch("https://jsonplaceholder.typicode.com/users")
    const users = await response.json();
    console.log("First User",users[0].name);

 }
 fetchUsers();
    
 