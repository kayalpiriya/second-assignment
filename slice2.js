function myName(name){
let firstletter = name.slice(0,1);
let capitalized = firstletter.toUpperCase();
let remainingletter = name.slice(1,name.length);
let lowercase = remainingletter.toLowerCase();
console.log("hello" +capitalized+lowercase);
}

myName("kayal")