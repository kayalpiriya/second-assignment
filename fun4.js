function leap(year){
    if(year%4===0 && year%100!==0){
        
            console.log("this is leap year");
        }
        else{
            if(year%400==0){
                console.log("this is leap year");
            }
            else{
                console.log("this is not leap year");
            }
        }
    }
    

    

leap(400);