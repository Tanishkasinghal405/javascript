const ProfileSection = document.getElementById("profile");
profile.style.background="cyan";
profile.style.padding="15px";
profile.style.texting="center";

//Task-2
const highlight = document.getElementsByClassName("important");
console.log(highlight.length);

for(i=0;i<highlight.length;i++){
    highlight[i].style.color="Blue";
    highlight[i].style.fontsize="30px";
}