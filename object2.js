function BellBoy(name,age,hasWorkPermit,languages) {
    this.name = name;
    this.age = age;
    this.hasWorkPermit = hasWorkPermit;
    this.languages = languages;
    this.work = function(){
        console.log(`${this.name} is ${this.age} and his/her statement of having workpermit is ${this.hasWorkPermit} he/she speaks ${this.languages} he/she starts working now.`);
    }
}

const bellBoy1 = new BellBoy("kayal",21,true,["tamil","english"]);
bellBoy1.work();