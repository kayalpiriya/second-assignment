function main(callback) {
    let a = 30;
    
    callback(a)
}
main(function (a) {
    let num = a%2
    if (num===0 ) {
        console.log("even number")
    }
    else{
       console.log("odd number") 
    }
})