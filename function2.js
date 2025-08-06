function leftLife(age){
    let years =90-age;
    let month =years*12;
    let weeks =years*52;
    let days =years*365;
    
    return(`you are left with ${days} days, ${weeks} weeks, ${month} month, ${years} years. `)
    

}
console.log(leftLife(21));