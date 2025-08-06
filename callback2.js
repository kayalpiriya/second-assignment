function numbers(a,b) {
    var sum = a+b;
    console.log("sum is :" + sum);
}
function processNumber(callBack) {
    let a = 2;
    let b = 4;
    callBack(a,b);
}
processNumber(numbers);