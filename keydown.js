let h2 = document.querySelector("h2");
let div= document.querySelector("div");
window.addEventListener("keydown",function(dets){
  if(dets.key==" "){
    h2.textContent= "space";
  }
  else{
      h2.textContent=dets.key;
  }

});