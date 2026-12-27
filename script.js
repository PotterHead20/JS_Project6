console.log("Script loaded");
const colors=["violet","indigo","blue","green","yellow","orange","red"];
const body=document.body;
let colorIndex=0;
let changeColor;
document.querySelector("#start").addEventListener("click",()=>{
    console.log("Start clicked");
    if(!changeColor)
    changeColor=setInterval(()=>{
        body.style.backgroundColor=colors[colorIndex];
        colorIndex=(colorIndex+1)%colors.length;
    },1000);
},false);
document.querySelector("#stop").addEventListener("click",()=>{
    clearInterval(changeColor);
    changeColor=undefined;
    body.style.backgroundColor="#212121";
},false);
