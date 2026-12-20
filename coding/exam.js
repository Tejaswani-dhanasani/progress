//normal variable declartion
let name = "teju";
// executing the code in the console
console.log(name)

//just a object type variable declaration
const person = {
    name : "teju",
};
console.log(person.name)

//global variable declaration
//where the variable is accessed everywhere we want to use the variable
let mine = "hima";
function show(){

    console.log(mine)
};
show();

//local variable declaration
//variable only accessed inside the function and cannot access outside the function
function self(){
    let char = "chinnu";
console.log(char);
};
self();


//Arithmetic operators : it only operates the simple mathematical operations
//such as addition, substraction, muliplication, division,etc.
let x = 10;
let y = 20;
let z = (x+y);
console.log(z);
let v = (x*y);
console.log(v);
let q = (y-x);
console.log(q);
let w = (y/x);
console.log(w);
let r = (y%x);
console.log(r);
let e = (x**y);
console.log(e);
let t = (y**x);
console.log(t);

//Assignment operators
//operators which helps to modify the valuees of same variable
let cost = 200;
cost += 100;
cost -= 50;
cost *= 2;
cost /= 5;
cost **= 2;
console.log(cost);

//Comparisional operators
//checks the condition or compares between values and data types too
let num = 20;
let dig = 30;
let digi = "20";
console.log(num == dig);
console.log(num === dig);
console.log(num == digi);
console.log(num === digi);
console.log(num > dig);
console.log(num > digi);
console.log(num >= dig);
console.log(num <= dig);
console.log(num != digi);
console.log(num !== digi);

//logical operators
//compares two conditions using AND, OR and NOT
console.log(num == digi && num === digi);
console.log(num == digi || num === digi);
console.log(!(num == digi && num === digi));
console.log(!(num == digi || num === digi));

//Hoisting: the process of declaration before executing the code for exmple
let today = "sunday";
console.log(today);      //it will give the results
//BUT
//console.log(view);
//let view = "screen";     #it will not give the results

//Nulish coalsing: returns right hand value when the left hand value is null or undefined.
let voice = null;
console.log(voice ?? "guest");
console.log(voice || "guest");

//Conditional Statements/operators: also called as terenary operators
//Used to execute different block of code based on a particular condition
//syntax:-  "CONDITION ? VALUE IF TRUE : VALUE IF FALSE"
let age = 15;
let result = age >= 18 ? "adult" : "minor";
console.log(result);

let marks = 50;
if (marks >= 90){
    console.log("Grade A");
}
else if(marks >= 75){
    console.log("Grade B");
}
else if(marks >= 50){
    console.log("Grade C");
}
else if(marks >= 35){
    console.log("Grade D");
}
else{
    console.log("Failed");}

//Loops : used to execute a block of code repeatedly until a specific condition is met.
//syntax:- 
      // for loop     :- (initialization, condition check, increment){execution of code}
      //while loop    :- initialization;  while (condition check) {execution of code; increment;}   
      //do while loop :- initialization; do{execution of code; increment;} while(condition check);    atleast runs once
//Example;
//for loop
for (let i = 1; i <= 10; i++){
    console.log(i)
}
//while loop
let m = 1;
while (m <= 10){
    console.log(m); m++
}
//do while loop
let H = 1;
do {console.log(H); H++}
while (H <= 1)

const fruits = ["apple", "mango", "banana"];
for (const fruit of fruits) {
    console.log(fruit);
}  

const human = {
    name : "Hima",
    years  : 24,
    subject : "Genetics"
};
for (const key in human){
    console.log(key);
}
for (const value in human){
    console.log(value);
}

//functions: Reusability of block of a code designed to perform particular task
//syntax:-    function functionname(){
                                  //function body 
//                                           }
//            functionname();
function click(){
    console.log("my message");
}
click();

//function declaration
function vasu(){
    let srinu = "seedari";
    console.log(srinu);
}
vasu();

//function with parameters
function chinnu(name){
    console.log(name);
}
chinnu("chinnari");

function add(n,m){
    console.log(n+m);
}
add(20,30);

function product(l,k){
      console.log(l*k);
}
product(20,50);

//nameless function :- a function without function name; also called as anonymous function
//basic syntax:- function(){statement}
let strength = function(){
    console.log("love");
}
strength();