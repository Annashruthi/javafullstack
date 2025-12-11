class Student{
    constructor(name,dept){
        this.name = name;
        this.dept = dept;
        
    }
    display(){
        console.log(`Student: ${this.name},Dept: ${this.dept}`)
    }
}
const s1 = new Student ("shru","EIE")
s1.display()