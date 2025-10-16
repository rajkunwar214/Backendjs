let h1 = document.querySelector("h1");

let body = document.querySelector("body");
body.prepend(h1);
let p = document.querySelector("p");
body.append(p);

let h3 = document.createElement("h3");
h3.textContent= "hey Deear";
h3.style.color ="blue";
body.prepend(h3);
console.log