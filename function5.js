function fizzbuzz(){
    let a = 1;
    let number = [];
    while(a <=100) {
        a++;
      console.log(number);

         if(a%3==0 && a%5==0){
            number.push("FuzzBuzz")
         }
         else if(a%3==0){
            number.push("fizz");
         }
         else if(a%5==0){
            number.push("buzz");
         }
         else{
            number.push(a);
         }
    }

}
    


fizzbuzz();