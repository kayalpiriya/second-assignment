function fibonacci(num) {
    let number = [0,1]
    let a = 0;
    let b = 1;
     let c = 0;

    while (c<(num-2)) {
        c = a+b;
        a = b;
        b = c;
         number.push(c);
    }
console.log(number);

        
    }
fibonacci(21);