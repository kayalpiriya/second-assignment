class bankAcount {
    constructor(owner,balance=0) {
        this.owner = owner;
        this.balance = balance;
    }
    deposit(amount){
       this.balance += amount;
    }
    getBalance(){
        return this.balance;
    }
    withdraw(money){
        if(this.balance > money){
            this.balance -= money;
            console.log("you get cash")
        }
        else{
            console.log("you can't get cash")
        }
        
    }

}
const user1 = new bankAcount ("kayal")
user1.deposit(4500);
user1.withdraw(3000);
user1.getBalance();