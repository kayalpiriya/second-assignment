class  Student {
    constructor(name,age,course) {
        this.name = name;
        this.age = age;
        this.course = course;
    }
    learn(){
        console.log(`I am ${this.name}, I am ${this.age}, I am learning ${this.course} now.`);
    }
}

const student1 = new Student("kayal",21,"java");
console.log("I am " + student1.name);
student1.learn();