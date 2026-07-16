/*const student={
    fullName:"gaurav pandey",//proprties
    marks:94.4,
    printMarks:function(){     //methods
        console.log("marks =",this.marks);
    },
};

// set prototype using __proto__
const employee={      //object1
    calcTax() {
        console.log("tax rate is 10%");
    },
};
const karanArjun={    //object2
    salary:50000,
};
karanArjun.__proto__=employee;  //object2__proto__=object1;   object2 ka properties and method will be used by object1

//if object and prototype are same then object's method will be used 
const employee1={      //object1
    calcTax() {
        console.log("tax rate is 10%");
    },
};
const karanArjun1={    //object2
    salary:50000,
    calcTax(){
        console.log("tax rate is 20%");
    }
};
karanArjun1.__proto__=employee;  //object2__proto__=object1;*/
/*
//CLASS
class ToyotaCar{
    constructor(brand,mileage){
        console.log("creating new objects");
        this.brand=brand;
        this.mileage=mileage;
    }
    start(){
        console.log("start");
    }

    stop(){
        console.log("stop");
    }
   // setBrand(brand){
      //  this.brandName=brand;  //constructor removers its use
   // }
}

let fortuner=new ToyotaCar("fortuner",10);//constuctor
//fortuner.setBrand("fortuner");//constructor removes its use
console.log(fortuner);
 */
/*
//inheritance in js
//eg:1
class Parent{
    hello(){
        console.log("hello");
    }
}
class child extends Parent{

}
let obj=new child();
//eg:2
class Person{
    constructor(){
        this.species="homo sapiens";
    }
    eat(){
        console.log("eat");
    }
    sleep(){
        console.log("sleep");
    }
    work(){                 //method overiding
        console.log("do nothing");
    }
}

class Engineer extends Person{
    work(){                     //method overiding
        console.log("sleep problems,build something");
    }
}
class Doctor extends Person{
    work(){                   //method overiding
    console.log("treat paitent");
    }
}

let obj1=new Engineer();
console.log(obj1);
console.log(obj1.work());//method overiding
console.log(obj1.eat());
let obj2=new Doctor();
console.log(obj2);
console.log(obj2.work());//method overiding
console.log(obj2.sleep());
*/ 
//super keyword part 1
/*class Person{
    constructor(){
        console.log("enter parent constructor");
        this.species="homo sapiens";
    }
    eat(){
        console.log("eat");
    }
}

class Engineer extends Person{
    constructor(branch){
        console.log("enter child constructor");
        super();//to invoke parent class constructor
        this.branch=branch;
        console.log("exit child constructor");
    }
    work(){                    
        console.log("sleep problems,build something");
    }
}
let engObj=new Engineer("chemical engineer");
console.log(engObj);*/

//super keyword part 2
/*class Person{
    constructor(name){
        this.species="homo sapiens";
        this.name=name;
    }
    eat(){
        console.log("eat");
    }
}

class Engineer extends Person{
    constructor(name){
        super(name);//to invoke parent class constructor   
    }
    work(){  
        super.eat();                  
        console.log("sleep problems,build something");
    }
}
let engObj=new Engineer("Gaurav");
console.log(engObj);
console.log(engObj.work());
*/
//Error handling
//without try-catch
/*let a =5;
let b =10;
console.log("a=",a);
console.log("b=",b);
console.log("a+b =",a+b);
console.log("a+c =",a+c);
console.log("a*b =",a*b);
console.log("a-b =",a-b);
console.log("a/b =",a/b);*/
//with try-catch
/*let a1 =10;
let b1 =5;
console.log("a1=",a1);
console.log("b1=",b1);
console.log("a1+b1 =",a1+b1);
try{
 console.log("a1+b1 =",a1+c1);
} catch(err){
  console.log(err);
}
console.log("a1*b1 =",a1*b1);
console.log("a1-b1 =",a1-b1);
console.log("a1/b1 =",a1/b1);
*/
//asynchronus
/* 
console.log("one");
console.log("two");
function hello(){
    console.log("hello");
}
setTimeout(hello,4000);//timeout:4second=4000milisecond and here hello is a callback
console.log("three");
console.log("four");

//callback
function sum(a,b){
    console.log(a+b);
}
function calculator(a,b,sumCallback){
    sumCallback(a,b);
}
calculator(1,2,sum);//sum is callback
*/

/*function getData(dataId,getNextData){
    //2sec setTimeout
    setTimeout(()=>{
        console.log("data",dataId);
        if(getNextData){
            getNextData();
        }
    },2000);
}
//CALLBACK HELL=nested callback a pyramid structure
getData(1,()=>{
    console.log("getting data2....");
    getData(2,()=>{
        console.log("getting data3....");
        getData(3,()=>{
           console.log("getting data4.....");
           getData(4);
        });
    });
});*/

//promises
/*let promise1 =new Promise((resolve,reject)=>{
    console.log("i am promise");
    resolve("success");
});
console.log(promise1);

let promise =new Promise((resolve,reject)=>{
    console.log("i am promise");
    reject("some error occured");
});

function getData(dataId){
    //2sec setTimeout
   return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data",dataId);
        resolve("success");
    },5000);
   });
}
//let promise2=getData(123)
//promise2    it will show pending 
//here data123 will be give after 5 milisec
//promise2     it will show success
function getData1(dataId){
    //2sec setTimeout
   return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        reject("error");
    },5000);
   });
}
//let promise3=getData(123)
//promise3    it will show pending 
//here error will be given after 5 milisec
//promise3     it will show reject*/

//promise then
/*const getPromise=()=>{
    return new Promise((resolve,reject)=>{
        console.log("promise2....");
        resolve("success");
    });
};
let promise2=getPromise();
promise2.then((res)=>{
    console.log("promise fulfilled",res);
});*/

//promise catch
/*const getPromise1=()=>{
    return new Promise((resolve,reject)=>{
        console.log("promise3....");
        reject("network error");
    });
};
let promise3=getPromise1();
promise3.catch((err)=>{
    console.log("rejected",err);
});*/ 

/*function asyncFunc1(){
   return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data1");
        resolve("success");
    },4000);
   });
}
function asyncFunc2(){
    return new Promise((resolve,reject)=>{
     setTimeout(()=>{
         console.log("data2");
         resolve("success");
     },4000);
    });
 }
//console.log("fetching data1....");
//let p1=asyncFunc1();
//p1.then((res)=>{
//   console.log("fetching data2....");
//    let p2=asyncFunc2();
//    p2.then((res)=>{})
//});
//more simplified form than above
console.log("fetching data1....");
asyncFunc1().then((res)=>{
  console.log("fetching data2....");
asyncFunc2().then((res)=>{})
});*/

//now lets solve the same callback hell function

/*function getData(dataId){
    //3milisec setTimeout
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data",dataId);
        resolve("success")
    },3000);
  });
}
//promise chain
//getData(1).then((res)=>{
//    console.log(res);
//    getData(2).then(()=>{
//       console.log(res);
//   });
//});
//more simplified form than above
console.log("getting data1....");
getData(1)
.then((res)=>{
    console.log("getting data2....");
   return getData(2);
})
.then((res)=>{
        console.log(res);
});*/

//async-await
//async function
/*async function hello(){
    console.log("hello");
}    //hello()
//await
function api(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("Weather data");
            resolve("success");
        },2000);
    });
}

async function getWeatherData(){
    await api();
    await api();
}   //getWeatherData()

function getData(dataId){
    //3milisec setTimeout
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data",dataId);
        resolve("success")
    },3000);
  });
}

//Async-await
async function getAllData(){
    console.log("getting data1....");
    await getData(1);
    console.log("getting data2....");
    await getData(2);
    console.log("getting data3....");
    await getData(3);
}   //getAllData()

//iife function
(async function (){
    console.log("getting data1....");
    await getData(1);
    console.log("getting data2....");
    await getData(2);
    console.log("getting data3....");
    await getData(3);
})();*/

//api
/*const URL="https://cat-fact.herokuapp.com/facts";
const factPara=document.querySelector("#fact");

const getFacts=async()=>{
    console.log("getting data.....")
    let response= await fetch(URL);
console.log(response);//json format
let data=await response.json();
console.log(data[0].text);
console.log(data[1].text);
console.log(data[2].text);
//or we can directly sow it on site
 factPara.innerText=data[3].text;
}    //getFacts()*/