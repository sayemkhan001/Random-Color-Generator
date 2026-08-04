const color = document.querySelector("#color");
const btn = document.querySelector("#btn");

const hex = [
  "0","1","2","3","4","5","6","7",
  "8","9","A","B","C","D","E","F"

];


btn.addEventListener("click", function(){


let hexColor = "#";

for( let i=0; i< 6; i++ ){

const random = Math.floor(Math.random() * 16);



hexColor += hex[random];

}

console.log(hexColor);
color.textContent = hexColor;

color.style.backgroundColor = hexColor;



});


