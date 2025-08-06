    
class person {
    constructor(firstName,lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    fullName(){
        console.log(`my firstname ${this.firstName} lastname ${this.lastName}`)
    }
}
const name1 = new person ("kayal" ,"priya")
// console.log("i am " + name1.firstName);
name1.fullName();