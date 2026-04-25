// ! DOM [DOCUMENT OBJECT MODEL] ==> INSIDE BOM DOM IS THERE
// ! DOM IS INTERFACE PROVIDED BY BROWSWER TO MANIPULATE THE HTML

// access the elements
// ! document.getElementById('') ==> returns individual element
// let h1 = document.getElementById('head1');
// console.log(h1);

// ! document.getElementsByClassName() => returns html collection of  multiple elements with same class name
// let parag = document.getElementsByClassName('para');
// console.log(parag);

// ! document.getElementsByTagName() => returns html collection of multiple elements by their tag name
// let p = document.getElementsByTagName('div');
// console.log(p);

// ! document.getElementsByName() => returns node list of multiple elements of that name
// let heading = document.getElementsByName('heading');
// console.log(heading);

// ! target according to css
//!document.querySelector() => returns individual element of first occurance
// ! we can target using id, class name, or tagname
// let para = document.querySelector('.para');
// console.log(para);

// ! target all the elements
// ! document.querySelectorAll() =>returns node list having all the occurences
// let para1 = document.querySelectorAll('.para');
// console.log(para1);


// alert('hello')



// let heading=document.getElementById('heading');
// heading.style.backgroundColor='blue';

// let para=document.getElementsByClassName("para");
// para.style.backgroundColor='red';

// let paras=document.getElementsByTagName('p')
// console.dir(paras)

// let firstEle=document.querySelectorAll( 'p')
// console.log(firstEle);




// let elements=document.querySelector('div')
// console.log(elements);
    



// let div=document.createElement('div');
// // console.log(main)

// document.body.append(div);
// div.innerHTML='<h1>My name is shaik Khasim Basha</h1>'

// div.style.backgroundColor='red'



let mode=document.querySelector('#mode');

let currmode='light';
mode.addEventListener("click",()=>{
        if(currmode==='light'){
            currmode='dark'
        document.body.classList.add('dark');
        document.body.classList.remove('light')
        }else{
            currmode='light'
        document.body.classList.add('light');
        document.body.classList.remove('dark');
            }    console.log(currmode)
})


















