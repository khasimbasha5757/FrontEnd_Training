// !--Object-------/
// let person={
//     name:'Khasim basha',
//     city:'Hyderabad',
//     age:21,
//     isMarried: true,
//     skills:['Spring Boot','html','css'],
//     greet:()=>{
//         console.log("Hello everyone");
//     }
// }

//!-------Onject.entries()

// let entries=Object.entries(person);
// console.log(entries)


// !--Object.keys to take the keys in the object
// let keys=Object.keys(person);
// console.log(keys);
// !--Object.Values to take the values in the object
// let values=Object.values(person);
// console.log(values);


// console.log(person.name);
// console.log(person['city'])

// person.city='Delhi';
// console.log(person['city'])
// person.greet()
// delete person.age;
// console.log(person.age);


// !--Seal: do not delete or do not add new property but modify property

// Object.seal(person);


// console.log(Object)


// person.name='vaibhav';
// !-- we cant add new property
// person.Country='India';
// delete person.name;
// console.log(person);


// !--Freeze()
// !---user cant even add modify and delete and cant do anything

// Object.freeze(person);
// person.name='Droto';
// person.country='India';
// delete person.city;
// console.log(person);


// !-----Array Destructuring:
// !-----we are exctracting elements from array and storing inside the variable
// let marks=[10,20,30,40,50,60];
// console.log(marks[2])
// let [a,b,c]=marks;
// console.log(a);
// console.log(b);
// console.log(c);
// let [x,,,,,z]=marks;
// console.log(z);


// !--- Object Destruction
//!--Extracting properties from an object and storing inside variable
//!---we need to give same name for variable which we used in object properties
// let person={
//     name: 'Kahhhseeeeeeeeeeeeeem',
//     city: 'Bangalore'
// }

// let {name,city}=person;
// console.log(name);

// var name='Khasim';
// console.log(name);

// !--Spread ==>when  it is written in the right habd side of the equals to symbol.
// !--Extracting the elements
// !-- in array
// let week1=[10,20,30]
// let week2=[30,60,90]

// let combine=[...week1,...week2]
// console.log(combine)

// !--In object
// let person={
//     name:'Sushanth',
//     city:'Hyderabad'
// }
// let updatedPerson={
//     ...person,
//     country:'India'
// }

// console.log(updatedPerson);

// !--Rest==> when it is written in the left hand side of the equals to symbol.
// !--packing the elemeents
// let marks=[10,20,30,40,50,60,70,80,90,100,110];
// let [a,b,...c]=marks;

// let user={
//     username:'khasim',
//     role:'admin',
//     salary:1099999
// }

// let {username,...extra}=user;
// console.log(extra)


// !----in function
// !--rest::::whenever we write this in function declaration then it is rest 
// function add(a,b,...c){
//     console.log(c);
//     let res=c.reduce((acc,cur)=>{return acc+cur},0);
//     console.log(res)
// }
// add(10,20,30,40,50,60,70,80,90);

//!--Spread
let marks=[10,20,30,40,50,60];
function add(a,b,c,d,e,f){
    console.log(a+b+c+d+e+f);
}
add(...marks);