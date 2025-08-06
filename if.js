const d = new Date("july 21 ,1983 22:15:00");
console.log(d);
let hours = d.getHours();
console.log(hours);

if(hours<=10 ){
  console.log("good mornig");
}
  else if(hours>10 && hours<=14){
    console.log("good aftenoon");
  }
else if(hours>14  && hours<=17){
    console.log("good evening");
}
else {  
  console.log("good night");
}