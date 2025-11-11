//for printing value
let arr =[3,78,98,89,90];//array literal
for(let val of arr){
    console.log(val);
}
for(let i in arr){
    console.log(i);
}
// for(let str of object){
//     console.log(str)
// }
let string = "rinki"
for(let str of string){
    console.log(str)
}
let obj = {
    x:4,
    y:6
}
console.log(obj.x)
//sparse
let spar = [1,,,,3]
console.log(spar);

console.log(arr[4]);//accessing array

//bitwise operator
let a = 90
console.log(a<=10 & 10>=12)

console.log(a<=100|a>100)
let ob = {x:1,y:2}
console.log("x" in ob)

let ar = [23,90,89,78]
console.log(1 in arr)

//instance of operator

// logical operator
let d = 8
console.log(d>=10 && 6<=d );
console.log(d>=12 || 34<=d);

// prompt input
// let val = prompt("enter a number")
// console.log(val);
// alert("something happened")
console.log("7"+6)

// eval function
console.log(eval("8 + 3"))

// basic function
function name(n){
    console.log(n);
}
name("Rinki")

// object formation
let obje = {x:4 , y:9};//empty object
console.log(obje.x)

console.log(5<<2)//left shift
console.log(5>>2)


