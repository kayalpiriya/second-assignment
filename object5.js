class car {
    constructor(brand,year){
        this.brand = brand;
        this.year = year;
    }
    honk(){
        console.log(`car brand ${this.brand} year ${this.year} `)
    }
}
const car1 = new car ("BMW",2000);
console.log("beep");
car1.honk();