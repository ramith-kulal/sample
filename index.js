// console.log("Hello, World!");
// alert("hello world")
// prompt(
//     "Please enter your name:"
//  )    
// let a = 20 
//  let b = 40
//  console.log(a%b)
//  console.log(a**b)
//   console.log(typeof(a*b)) ramith can code

// let a = 20
// let b = 30

// console.log(a==b )
// console.log(a===b)
// console.log(a+=a)
// console.log(b-=b)
// console.log(a<=b)
// console.log(b>=a)
// console.log(a!=b)
// console.log()
// console.log()
// console.log(a>b && b==a && a>b || b==a)
 

// let CanVote = a >18 ? "can Vote" : " cannot Vote"
// console.log(CanVote)    

// console.log(a>>1)
// console.log(b<<1)
// console.log(b&a)
// console.log(b|a)

// const arr = [0,1,2,3]
// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     console.log(element)
// let i =0
// do {
//      console.log(arr[i])
//     i++
// } 
// while (i<arr.length) {
   
// }

// let marks = 78
// if (marks>=90) {
//     console.log("scooty")
// } 
// else if(marks >= 80 && marks <= 90)
// {
// console.log("mobile")
// }
// else if(marks >= 70 && marks <=80)
// {
// console.log("smart watch")
// }
// else if(marks >= 60 && marks <= 70)
// {
// console.log("flying chappal")
// }
// else {
//     console.log("dis own")


// }
//  const day = 2
//  switch(day)
//  {
//     case 1 :
//         console.log("monday")
//         break
//         case 2 :
//         console.log("tuesday")
//         break
//         case 3 :
//         console.log("wednesday")
//         break
//         case 4 :
//         console.log("thursday")
//         break
//         case 5 :
//         console.log("friday")
//         break
//         default :
//         console.log("error")
//         break
//  }
// let a = 10
// let b = 20
// const demo = (a,b)=>{
//     return a+b
// }
// const demoadd = (a,b)=>{
//     return a-b
// }
// const demomultiply = (a,b)=>{
//     return a*b
// }
// function  demo2(){
//     console.log("hello world 2")
// }
// value=demo(a,b)
// console.log(value)
// value2=demoadd(a,b)
// console.log(value2) 
// value3=demomultiply(a,b)
// console.log(value3)

// const demo = ()=> {
//     console.log("hello world")
// }

// const demo2 = (demo) =>
// { 
//     console.log(" Hello from demo 2")
//     demo()
// }
// demo2(demo)

// console.log("hello world 1")
// setTimeout(() => {
//     console.log("hello world 2")
// }, 1000)

// console.log("hello world 3")
// setTimeout(() => {
//     console.log("hello world 4")
// }, 2000)

// console.log("hello world 5")
// setInterval(() => {
//     console.log("hello world 6")
// }, 10000);

// console.log("hello world 7");

// (function () {
//     console.log("hello world 8");
// })();


// async function data() { 
//     let data = await fetch("https://jsonplaceholder.typicode.com/posts/1/comments")
// parse = await data.json()
// console.log(parse)}
// data()

const arr = [1,2,3,4,5,6,6]
// console.log(arr.length)
// console.log(arr.push(7))
// console.log(arr.pop())
// console.log(arr.shift())
// console.log(arr.unshift(0))
// console.log(arr.indexOf(3))
// console.log(arr.lastIndexOf(6))
// console.log(arr.includes(4))
// console.log(arr.reverse())
// console.log(arr.sort())
// console.log(arr.concat([7,8,9]))
// console.log(arr.slice(2,5))

// console.log(arr)
// console.log(arr.splice(0, 2, 0, 2))

// console.log(arr.includes(3))
// console.log(arr.reverse())
// console.log(arr.join("-"))
// console.log(arr.concat(arr))
// console.log(arr.find(numb=>numb>5))
console.log(arr.map(numb=>numb*2))
console.log(arr.filter(numb=>numb>3))
console.log(arr.reduce((acc,numb)=>acc+numb,0))