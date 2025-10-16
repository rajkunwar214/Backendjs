// let fn = function (...v){
//   console.log(...v);
//   console.log(typeof(v))
//   console.log(v);
// }
// fn(2,3,4,4,5,5,6,7,8,9,8,7,7);
// High order function kya hota hai 
// yese function jo parameter ke jagah pe function recieve karte hoo ya return me bhi function return karte hoon
//  function fun(val){
//   console.log(val()); 
//  } 
//  fun(function(){
//   console.log(" hey this is hof");
//  })
// let val = function(){
//   console.log(" hellow")
// }
// console.log(val());
// function fun(){
//   return function(){
//     console.log(" hellow");
//   }
// }
//  fun()()
// function mul(a,b){
//   return(a*b);
// }
// console.log(mul(9,7));
// let mul =(a=3,b=8)=>{
//   return (a*b)
// }

// console.log(mul());
function addition(...addi){
  let total=0;
  addi.forEach( function(val){
    total=total+val;
  })
  return total;

}
console.log(addition(20,45,34,56,78));