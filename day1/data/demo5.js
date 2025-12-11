//core demo.js
const fs = require('fs');
const path = require('path');
const os = require("os");

//Create a text file

fs.writeFileSync("samole.txt","Hello from Node.js core modules!");

//Read file
const data = fs.readFileSync("sample.txt","utf-8") ;
console.log("File Content: ",data);

//path example
console.log("File EXtension",path.extname(__filename));

//od example
console.log("CPU Count:",os.cpus().length);