function calBody(weight,height){
    let heightmeter;
    if(height>5){
        heightmeter=height/100;
    }
    else{
        heightmeter=height;
    }
    
    let bmi =Math.floor(weight/heightmeter**2);

 return `you are bmi ${bmi}`


}

function calculation(bmi){
    if(bmi<18.5){
        console.log("under weight");
    }
    else if(bmi>=18.5 && bmi<24.9){
        console.log("normal weight");
    }
    else if (bmi>25 && bmi<29.9){
        console.log("over weight");
    }
    else{
        console.log("obese");
    }
}

console.log(calBody(40 , 170));
calculation();