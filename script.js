const roles = ["Frontend Developer", "UI Enthusiast", "Freelancer"];
let i = 0;
let j = 0;
let currentRole = "";
let isDeleting = false;

function typeEffect(){
  currentRole = roles[i];
  document.getElementById("typing").textContent = currentRole.substring(0,j);

  if(!isDeleting && j < currentRole.length){
    j++;
  } else if(isDeleting && j > 0){
    j--;
  } else {
    isDeleting = !isDeleting;
    if(!isDeleting) i = (i+1)%roles.length;
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();