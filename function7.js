function whoIsBuying(names) {
    var numOfPl=names.length;
    var randomPl=Math.floor(Math.random()*numOfPl);
    console.log(randomPl);
    var selectperson = names[randomPl];
    console.log(selectperson +" you are the lunch buyer")
}
whoIsBuying(["thilax","shaka","kayal","lakki","olir","dasi","sathu","sajeeth"]);