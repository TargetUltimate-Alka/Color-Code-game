let color_container =document.getElementById("color-container");
let option_box =document.getElementById("option-box");
let generated_color = null;
let score_box =document.getElementById("score");
let marks =0;
function generateNumberBetween(min , max){
  return min + Math.floor(Math.random()*(max-min));
  
}
function  rgbColors(){
  const red = generateNumberBetween(0 , 255);
  const green = generateNumberBetween(0 , 255);
  const blue = generateNumberBetween(0 , 255);
  // spaces before the $ matters a lot 
  return `rgb(${red}, ${green}, ${blue})`;
}


function increament(){
  marks = marks +1 ;
  score_box.innerText = marks;
}
function validateColor(el){
 const selectedColor = el.target.style.backgroundColor ;
 if(selectedColor===generated_color){
  increament();
 }
  window.localStorage.setItem("marks" ,marks );

 startTheGame();
}

function startTheGame(){
      score_box.innerText =window.localStorage.getItem("marks" );
      option_box.innerHTML = "";   // Clear previous boxes
      generated_color = rgbColors();
      color_container.innerText =generated_color;
      let answer_index = generateNumberBetween(0 , 6);
      for(let i=0;i<6;i++){
        let division = document.createElement("div");
        division.addEventListener("click", validateColor);
        division.style.backgroundColor = i=== answer_index  ?generated_color : rgbColors();
        option_box.append(division);
       
        
     }
     
     
}


window.addEventListener("load",startTheGame);

