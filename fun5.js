var output = [];
var a = 1;

function numAdd(){
    


    if(a%3===0 && a%5===0){
        output.push("fizzBuzz");
    }
    else if(a%3===0){
        output.push("fizz");
    }
    else if(a%5===0){
        output.push("buzz");
    }
    else{
        output.push(a);
    }
    
    a++;
    console.log(output);

}

numAdd();
numAdd();
numAdd();
numAdd();
numAdd();
numAdd();
numAdd();
numAdd();
numAdd();
numAdd();
numAdd();
numAdd();
numAdd();
numAdd();
numAdd();

