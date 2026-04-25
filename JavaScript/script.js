// console.log("Chotu")

// console.log("Hiii")


//variable

//var,let,const are keywords not datatypes


// var a=10;
// var username='sushant';
// let b=20;
// var a=20;
// console.log(a)

// let a=100;
// a=200;
// console.log(a)

// const z=10;
// // z=20;
// console.log(z);

// var can do both re declaration and re initialization
//let can do only re initialization not re declaration
//const can only do initialization and declaration and nothing else
// {
//     var x=100;
//     let y=150;
//     console.log(y)
// }
// console.log(x)

// function add(){
//     let a=10;
// }
// add();
// console.log(a);
// let username="khasim";
// console.log(username);
// let details=`my name is ${username}`;
// console.log(details);

// let dtls="i am from 'LPU' ";
// console.log(dtls)

// let a=null;
// console.log(typeof a);
// console.log(a);


// let a=9876543245678;
// console.log(a)
// console.log(typeof a)


// let arr=['vikas',18,true]
// console.log(arr)
// let a=10;
// let b=20;
// let res=a+=b;
// console.log(res);
// let a=10;
// let b=10;
// console.log(a===b);

// let username='Vikas';
// console.log(username.length);
// // username.toUpperCase()
// console.log(username.toUpperCase());
// let username='Vikas';
// console.log(username.length);
// username.toLowerCase()
// console.log(username.toLowerCase());

// let locatio='india'
// let replace=locatio.replaceAll('i','s')

// console.log(replace);

// let info="     i am from LPU         "
// console.log(info);
// console.log(info.length)
// let removedEnd=info.trimEnd();
// console.log(removedEnd);
// console.log(removedEnd.length);
// let removedStrt=removedEnd.trimStart();
// console.log(removedStrt);
// console.log(removedStrt.length)
// let finalTrim=info.trim();
// console.log(finalTrim.length);

// let info="i am from punjab India";
// console.log(info);

// let part1=info.substring(8,11);
// console.log(part1);

// let part2=info.substring(10,16);
// console.log(part2);
// let info="i am from punjab india";
// let part1=info.slice(2,9);
// console.log(part1);
// let part2=info.slice(-5,-1)
// console.log(part2);
// let res=info.split(' ');
// console.log(res);

// let firstName='Khasim ';
// let lastName='Basha';
// console.log(firstName.concat(lastName," Swarna"));



// named functions
// function add(a=10,b=20){
//     console.log(a+b);
// }
// add(50,100);

//!--Unnamed Functions/Anonymous Functions

// (function(a,b){
//     console.log(a*b);
// }(20,5))


// IIFE(iMMEDIATE INVOKE fUNCTION eXPRESSION)

// (function(a,b){
//     console.log(a*b);
// })(20,5)

// function Expression(Storing function inside a variable)

// let div=function(a,b){
//     console.log(a/b);
// }
// div(40,5);

// Higher Order Function & Callack Function
// !--Higher Order Function: Function which accept another function as parameters
// !--CallBack Function: Function which passed as argument to another function.

// function hof(name,clb){
//     console.log(name);
//     clb();
// }
// function clb(){
//     console.log("I am from callback function");
// }
// hof('sushanth',clb)

// Arrow Functions

// !--It is Shorter way to create Function
// No need to use Function Keyword

// let mult=(a,b)=>{
//     console.log(a+b);
// }
// mult(10,20);

// !--If arrow Function is Accepting only one parameter no need to write paranthesis;

// let mult=a=>{
//     console.log(a*a);
// }
// mult(20);

// !-- if we are writing only one statement inside the arrow functions then there is no need of curly brackets also

// let mult=a=>console.log(a*a);
// mult(10);


// explicit return

// function add(a,b){
//     return a+b;
// }
// let res=add(10,20);
// console.log(res);

//(implicit return which is only available for arrow function)
// let add=(a,b)=>a+b;
// let res=add(10,90);
// console.log(res);
//!--Nested Function
// function parent(name,city){
//     console.log(name);
//     function child(){
//         console.log(city);
//     }
//     child();
// }

// parent('sushant','Bangalore');

// function parent(){
//     let name='Khasim';
//     let city='Hyd';
//     console.log(name);
//     function child(){
//     console.log(city);}
//     child()
// }


// parent()


// ---Function Currying

// function outer(a){
//     let name="Khasim basha";
//         return function inner(b){
//             console.log(name);
        
//         return function innerMost(c){
//             console.log('i am inner most function');
//             console.log(a+b+c);
//         }
// }
// }
// outer(10)(20)(30);

// currying

// let multi= a=>b=>c=>a*b*c;
// console.log(multi(10)(2)(3));


// !----------Arrays

// let subject=['java','05',"Cloud",100,80,40];

// console.log(subject);
// console.log(subject[1]);
// console.log(subject[3]);


// subject.push(100);
// console.log(subject);


// let marks=[40,50,60,70,80];
// marks.push(100);
// console.log(marks);
// marks.pop();
// console.log(marks);
// marks.unshift(30);
// console.log(marks);
// marks.shift();
// console.log(marks);

// let marks=[40,50,60,70,80];
// console.log(marks)
// let part1=marks.slice(-2);
// console.log(part1);

// !--Splice
let marks=[100,90,80,70,60,50,40,30,20,10];
console.log(marks);
let final=marks.splice(5,3,1000,2000,3000,4000);
console.log(final);
console.log(marks);

// let students=['Vishwanath','Tanmoy','vaibhav','Subodh'];
// let marks=[-1,101,420,0,3];
// let allData=students.concat(marks);
// console.log(allData);



// let str='Khasim Basha';

// let res=str.split('').reverse().join('');

// console.log(res);


// !--map
// let marks=[40,50,60,70,80,90];
// marks.map(m=>console.log(m+10));
// console.log(marks);

// !--Filter

// let marks=[10,20,30,40,50];
// console.log(marks);
// let toppers=marks.filter(a=>a>=30)

// console.log(toppers)

// !--Reduce

// let marks=[10,20,30,40,50,60];
// let totalMarks=marks.reduce((acc,cur)=>{
// return acc+cur;
// },0)
// console.log(totalMarks);

// let marks=[10,20,30,40,50,60];

// console.log(typeof marks);

// let res=Array.isArray(marks);
// console.log(typeof res);