let shrey = (function(){
  let score =0;
  return {
    getscore:function(){
      console.log(score);
    },
  
    Setscore:function(val){
     score=val;
     console.log(score)

    }
  }

})()
console.log(shrey.Setscore(48));
console.log(shrey.getscore());