//mongoose-demo.js

const mongoose = require("mongoose");

//1.connect  to MangoDb
mongoose.connect("mongodb://localhost:27017/")
   .then(() => console.log("Mangodb Connected !"))
   .catch(err => console.log(err));
  
// Create schema 
const studentSchema = new mongoose.Schema({
    name : String,
    age: Number,
    course:String
}); 

//3.Create Model 
const Student = mongoose.model("Student",studentSchema);

//4.Insert Document 
async function createStudent(){
    const s = new Student({
        name:"Shruthi",
        age :20,
        course :"Java Full Stack"
    });
    const result = await s.save();
    console.log("Inserted:",result);
}
createStudent();
