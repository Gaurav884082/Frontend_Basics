/*
//primitive
let x=123;//number
let y="hii";//string
let isPass=true;//boolean
let z;//undefined
let l=null;//null
console.log(x);
console.log(y);
console.log(isPass);
console.log(z);
console.log(l);
//non primitive
const product={
    name:"parker",
    rating:4,
    price:270,
    offer:5,
};

console.log(product);
console.log(product.rating);
console.log(product["name"]);
product["offer"]=6;

//arithmatic operators
let a=5;
let b=2;

console.log("a+b=", a+b);
console.log("a-b=", a-b);
console.log("a*b=", a*b);
console.log("a/b=", a/b);
console.log("a%b=", a%b);
console.log("a**b=", a**b);*/

/*
console.log("++a =",++a);//6 pre increment
console.log("b++ =",b++);//2 post increment
console.log("b =",b); //3*/

/*let a=5;
let b=2;
console.log("5==2",a==b);//false
console.log("5!=2",a!=b);//true

//logical operator
let cond1= a>b;//true
let cond2= a==5;//true
let cond3= b==3;//false
console.log("cond1 && cond2=",cond1 && cond2);//true
console.log("cond1 && cond3=",cond1 && cond3);//false
console.log("cond1 || cond2=",cond1 || cond2);//true
console.log("cond1 || cond3=",cond1 || cond3);//true*/

//conditional statements
/* let age=15;
 if(age>=18){
    console.log("you can vote");
 }else{
    console.log("you cannot vote");
 }
 let Age=15;
 if(Age<18){
    console.log("junior");
 }else if(Age>60){
    console.log("senior");
 }else{
    console.log("middle");
 }
 //ternary operator
 let result=age>=18?"adult":"notadult";
 console.log(result);*/
 
 /*let num=prompt("Enter a number=")
if(num%5==0){
    console.log(num ,"is a multiple of 5");
}else{
    console.log(num , "is not a multiple of 5");
}*/
/*for(let i=0;i<=100;i++){
    if(i%2==0){
        console.log("even number is =",i);
    }
}*/
/*let str=prompt("enter your full name:");
let str1= "@" + str + str.length ;
console.log(str1);*/
/*
//array
let marks=[85,97,44,37,76,60];
let sum=0,avg=0;
for(let i =0;i<marks.length;i++){
    sum=sum+marks[i];
}
avg=sum/marks.length;
console.log( avg);

let prices=[250,645,300,900,50];
let finalPrice=0;
for(let i=0;i<prices.length;i++){
    finalPrice=0.1*prices[i];
    prices[i]=prices[i]-finalPrice;
}
console.log(prices);

 let foodItems=["potato","apple","burger","chips"];
 foodItems.push("paneer","lichi");
 console.log(foodItems);

 let deletedItem=foodItems.pop();
 console.log(deletedItem);

console.log(foodItems.toString());
let marvelHeroes=["thor","spiderman","ironman"];
let indianHeroes=["shaktiman","krish"];

let heroes=marvelHeroes.concat(indianHeroes);
console.log(heroes);
console.log(marvelHeroes.slice(1,3));
console.log(marvelHeroes.splice())

let arr=[250,645,300,900,50];
arr.splice(2,2,101,102);
console.log(arr);*/
/*
//function
function myFunction(x,y){  //void function
    console.log(x+y);
}
myFunction(1,2);

function sum(x,y){     //return type function
    s=x+y;
    return s;
}
let val= sum(4,2);
console.log(val);

//arrow function
function s(a,b){   //normal sum
    return a+b;
}
//modern javascript
const arrowSum =(a,b)=>{  //arrow function sum
    console.log(a+b);
}
console.log(arrowSum(4,5));
function m(a,b){     //normal mul
    return a*b;
};
const arrowMul =(a,b)=>{    //arrow function mul
    console.log(a*b);  
}
const printHello =()=>{    //arrow function without parameters
    console.log("Hello");  
}
console.log(printHello());

//forEachloop
//ex1-using normal function
let arr =[1,2,3,4,5];
arr.forEach(function printVal(val){
    console.log(val);
});
//ex2=using arrow function
let prr =[1,2,3,4,5];
prr.forEach((val)=>{
    console.log(val);
});
//ex3=using arrow function
let srr =["pune","delhi","mumbai"];
srr.forEach((val)=>{
    console.log(val.toUpperCase());
});
//ex4=three parameters that can be printed
let arr1=["pune","delhi","mumbai"];
arr1.forEach((val,idx,arr1)=>{              //arrow function
    console.log(val.toUpperCase(),idx,arr1);
});
//ex5=operations on individual value at each index
let arr2=[2,4,6,7];
arr2.forEach((val)=>{
     console.log(val*val);
});
//some more array method
//1]map method
//ex1=showing map is similar to foreach
let nums=[67,52,39];
 nums.map((val)=>{
    console.log(val);
 });
//ex2=storing the array in new array
 let nums1=[4,7,11];
 let newNums=nums1.map((val)=>{
    return val*2;
 })
;
console.log(newNums);
//filter method
// ex=filtering out all the even numbers 
let nums2=[1,2,3,4,5,6,7];
let evenArr=nums2.filter((val)=>{
    return val%2===0;
});
console.log(evenArr);
//reduce method=reducing the values to a single value
//ex1
let nums3=[5,6,2,1,3];
const output=nums3.reduce((prev,curr)=>{
    return prev+curr;//sum of all the numbers in the array
});
console.log(output);
//ex2
let nums4=[5,100,7,10,15];
const output1=nums4.reduce((prev,curr)=>{
    return prev>curr?prev:curr;//largest number of all the numbers in the array
});
console.log(output1);*/
/*
//dom
console.dir(document);
console.dir(document.head);
console.dir(document.body);
console.log(document.body);
//dom manipulation
let heading = document.getElementById("heading"); //h1
console.log(heading);
console.dir(heading);
let heading1=document.getElementsByClassName("heading1");
console.log(heading1);
console.dir(heading1);
let para=document.getElementsByTagName("p");
console.log(para);
//query selector
let firstEl=document.querySelector("p");//1st elemnt
console.dir(firstEl);
let allEl=document.querySelectorAll("p");//all elementi.e acess all the paragraphs
console.dir(allEl);
let firstEll=document.querySelector(".heading1");//1st elemnt
console.dir(firstEll);
let allEll=document.querySelectorAll(".heading1");//all elementi.e acess all the heading with same class
console.dir(allEll);
//properties
//1]tagname
console.log(firstEll.tagName);
//2]innerText
let div1=document.querySelector("div");
console.log(div1.innerText);
console.log(div1.innerText="hey");//innerText can make changes in running code
div1.innerText=div1.innerText+"hello!!";//another way of make change
console.log(div1.innerText);
//3]innerHtml
console.log(div1.innerHTML);
console.log(div1.innerHTML="<div>inner div</div>" )//innerHTML can make changes in the running code 
//4]TextContent
let hd2=document.querySelector(".heading2");
console.log(hd2.textContent);//hidden element is seen ie hello whose visibility is hidden
//attributes
//ex1=get attribute
let div2=document.querySelector("#box");
console.log(div2);                                 
let id =div2.getAttribute("id");
console.log(id);
//ex2=directly can be put into console.log
let para2=document.querySelector("h4");
console.log(para2.getAttribute("class"));
//set attribute
let para3=document.querySelector("h2");
console.log(para3.setAttribute("class","newclass"));//changes reflected in the html code
//style
div2.style.backgroundColor="green";
div2.style.fontSize="26px";*/
/*
//create element and insert element
let newBtn = document.createElement("button");
newBtn.innerText="click m";
console.log(newBtn);
let div4=document.querySelector("div");
div4.after(newBtn);//at last append ,for first prepend,for before node before,for after node after
*/
/*
//events
let btn1=document.querySelector("#btn");
btn1.onclick=()=>{
    console.log("btn was clicked");//if we copy the same program with different statement then second one will overwrite first one
    let a=25;
    a++;
    console.log(a);//26
};  */ 
//event object
/*let btn1=document.querySelector("#btn");
btn1.onclick=(evt)=>{
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientX,evt.clientY);
};*/
//event listener
/*let btn1=document.querySelector("#btn");
btn1.addEventListener("click",()=>{
    console.log("button was clicked-handler1");
});
btn1.addEventListener("click",()=>{
    console.log("button was clicked-handler2");//here no overwriting occurs 
});  
btn1.addEventListener("click",(evt)=>{
    console.log("button was clicked");
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
});
//remove event listener handler 3
let handler3=()=>{
    console.log("button was clicked-handler3");//here no overwriting occurs 
};
btn1.addEventListener("click",handler3);
btn1.addEventListener("click",()=>{
    console.log("button was clicked-handler4");//here no overwriting occurs 
});
btn1.removeEventListener("click",handler3);*/
//toogle button one click dark one click light
/*let modeBtn=document.querySelector("#btn");
let currMode="light";
modeBtn.addEventListener("click",()=>{
    if(currMode==="light"){
        currMode="dark";
        document.querySelector("body").style.backgroundColor="black";
    }else{
        currMode="light";
        document.querySelector("body").style.backgroundColor="white";
    }

console.log(currMode);
});//comment ot all the properties of css while running this code*/