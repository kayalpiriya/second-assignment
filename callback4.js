function add(a,b) {
    let sum = a+b;
    console.log(sum);
    
}
function subtraction(a,b) {
    let sub = a-b;
    console.log(sub);  
}
function divide(a,b) {
    let div = a/b;
    console.log(div);
}
function multiplication(a,b) {
    let multi = a*b;
    console.log(multi)
}
function main(x,y,operator) {
    operator(x,y)
}
main(4,5,add);