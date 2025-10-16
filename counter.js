function counter(){
  let count = 0;
  return function(){
    count= count+1;
    console.log(count);
  }
}
let c = counter()
console.log(c());
console.log(c());
console.log(c());
console.log(c());
console.log(c());
console.log(c());
console.log(c());
let d = counter();
console.log(d());


