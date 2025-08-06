function guestlist(name){
  let myArray = ["kayal", "thilaxsi", "sahana", "lucky", "olir"];
let chekckde = myArray.includes(name);

if(chekckde){
    console.log("welcome to message");
}
else{
    console.log("maybe next time");
}
}

guestlist("kujil");