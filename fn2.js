function getMilk(money) {
    console.log("Go stright") ;
    console.log("Take left");
    console.log("Find store");
 
 
    console.log("buy"+ calNoOfBottles(money,1.5)+ "Bottles of milk");
    console.log( calChange(money % 1.5))
 }
 function  calNoOfBottles(givenMoney,costPerPrice) {
    var noOfBottles = Math.floor(givenMoney,1.5);
    return noOfBottles;
 }
 function calChange(givenMoney,costPerPrice) {
    var change = givenMoney % 1.5;
    return change;
 }
 getMilk(5);