let input=document.querySelector("input");
input.addEventListener("input", function(dets){
  
    if(dets.data!=null){
      console.log(dets.data);
    }
})
function dblclick(){
  h2.style.color ="pink";
}
let h2 = document.querySelector("h2");
h2.addEventListener("dblclick",dblclick);

h2.removeEventListener("dblclick",dblclick);
document.addEventListener("keydown", function(event){
  console.log("yes", event.value);
});