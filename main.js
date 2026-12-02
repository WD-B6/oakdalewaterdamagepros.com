(function(){
var b=document.querySelector(".menu-btn"),n=document.getElementById("primary-nav");
if(!b||!n){return;}
b.addEventListener("click",function(){
var o=n.classList.toggle("open");
b.setAttribute("aria-expanded",o?"true":"false");
document.documentElement.style.overflow=o?"hidden":"";
});
window.addEventListener("resize",function(){
if(window.innerWidth>960){n.classList.remove("open");b.setAttribute("aria-expanded","false");document.documentElement.style.overflow="";}
});
})();
