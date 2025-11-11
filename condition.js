//if else statement
// let age = prompt("enter age")
// if(age>=18)
//     console.log("you are able to vote");
// else
//     console.log("you are not able to vote");

// let day = prompt("enter day")
// if(day==1){
//     console.log("Monday");
// }
//     else if(day==2){
//     console.log("Tuesday");
// }
//     else if(day==3){
//     console.log("wednesday");
// }
//     else if(day==4){
//         console.log("thursday");
//     }
//     else if(day==5){
//         console.log("friday");
//     }
//     else if(day==6){
//         console.log("saturday");
//     }
//     else if(day==7){
//         console.log("sunday");
//     }
// else{
//     console.log("there are no days");

// }

// switch
// let days = prompt("enter days") 
// switch(days){
//     case "1" : console.log("monday");
//     break;
//     case "2" : console.log("tuesday");
//     break;
//     case "3" : console.log("wednesday")
//     break;
//      case "4" : console.log("thursday")
//     break;
//      case "5" : console.log("friday")
//     break;
//      case "6" : console.log("saturday")
//     break;
//      case "7" : console.log("sunday")
//     break;
//     default : console.log("there is no days");
//     break;

// }

//printing count
let number = 0
 while(number<10){    //10 is not print because there is not a equal sign
    number++
    console.log(number)
 }

// printing table
 //  let tb = prompt("enter number");
//  let val = 0;
//  while(val < 10){
//     val++
//     console.log(val*tb);
//  }


 //sum program
//  let sum = 0;
//  let f = 0;
//  let num1 = 5;
//  while(f < 7){
//     f++
//    sum += num1;
//  }
// console.log(sum);

let sum1 = 0;
let m = 0;
let num2 = 7;
while(m<9){
    m++
    sum1 +=num2;
}
console.log(sum1);

//printing loop
for(let i=0;i<=10;i++){
    // console.log("hello world");
    console.log(`${i}=hello world`)
}

//sum 
let sum = 7;
for(let i =0; i<=10; i++){
    sum+=i
    
}
console.log(sum);

//table
let tb = 4;
let mul;
for(let i=1; i<=10; i++){
    mul = tb*i;
    console.log(`${tb} x ${i} = ${mul}`);
}

let data = [10,90,78,67],sum2= 0;
for(let val of data){
   sum2+=val;
   
}
console.log(sum2);

let obj = {
    x:1,
    y:2,
    z:3,
}
let key = "";
for(let val of Object.keys(obj)){
    key+=val;
}
console.log(key);


// let obj2= {
//     x:1,
//     y:2,
//     z:3,
// }
let key1 = 0;
for(let val of Object.values(obj)){
    key1+=val;
}
console.log(key1);

let pairs = "";
for(let[key1,key] of Object.entries(obj)){
    pairs+=key1 + key;
}
console.log(pairs);

let freq = {};
for(let letter of "missispia"){
    if(freq[letter]){
        freq[letter]++;
    }
    else{
        freq[letter] = 1
    }
}
console.log(freq);






