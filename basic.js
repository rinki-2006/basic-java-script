console.log("hello world");
let marks = 20
console.log(marks);

console.log(0xff);//hexadecimal 
console.log(15*16 + 15);

//math function
console.log(Math.pow(2,4));
console.log(Math.round(.4));
console.log(Math.round(.9));
console.log(Math.floor(1.9));
console.log(Math.abs(-4));
console.log(Math.random());//from 0-1
console.log(Math.sqrt(9));
console.log(1/0);
console.log(-1/0);

console.log(Number.parseInt(8.9));
console.log(Number.parseInt(7));
console.log(Number.isSafeInteger(8.9));
console.log(Number.isSafeInteger(8));
console.log(Number.parseFloat(7.8));
console.log(Number.parseFloat(7));

let D =Date.now;
let now = new Date();
console.log(now);

//string
let str = "hello everyone";
let str2 = "Rinki";
console.log(str);
console.log(str,str2);
console.log(str.length);

//string functions of indexes
console.log(str.indexOf("e"));
console.log(str.indexOf("p"));
console.log(str.lastIndexOf("o"));

//boolean function
console.log(str.startsWith("h"));
console.log(str.endsWith("e"));
console.log(str.includes("max"));

//create and modify
console.log(str.replace("h","H"));
console.log(str.toLowerCase());
console.log(str.toUpperCase());
console.log(str.normalize());

//inspecting individual character
console.log(str.charAt(7));
console.log(str.charAt(str.lenght-1));

//padding function
console.log("x".padStart(4));
console.log("x".padEnd(4));
console.log("x".padStart(4,"*"));
console.log("x".padEnd(4,")))"));
console.log("x".padEnd(4,"%"));

//space function
console.log("  Max   ".trim());
console.log("  Max  ".trimStart());
console.log("  Max  ".trimEnd());

//misclleneous function
console.log("&".repeat(10));
console.log("@".repeat(10));

console.log(String.prototype);
console.log(Number.prototype);
console.log(7.5*4)
console.log("7"*"5")
console.log("7"+"5")
console.log("7"/"5")
console.log("7"-"5")







