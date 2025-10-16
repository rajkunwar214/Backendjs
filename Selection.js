
let select=document.querySelector("select");
let device = document.getElementById("selectiondevice");
select.addEventListener("change",function(dets){ 
  let selectedoption = dets.target.options[dets.target.selectedIndex].text;
  
  console.log(selectedoption);
  console.log(dets.target.value);
  device.textContent = `${selectedoption }Device Selected` ;

});


