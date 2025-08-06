function greet(name) {
    console.log("Good morning," + name);
}
function  processUserInput(callBack){
    let name = "kayal"
    callBack(name);
}
processUserInput(greet);