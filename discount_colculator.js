function discounter(num){
  return function(n){
      return num -(num*(n/100))
  }
 }
let dis = discounter(89000)
 let disc=dis(0.1)
 console.log(disc);