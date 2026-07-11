let start=document.getElementById('start');
let stop=document.getElementById('stop');
let id;
let working=true;
start.addEventListener('click',function(){
  if(working===false){
    return;
  }
  working=false;
  id=setInterval(function(){
  let red=Math.floor(Math.random()*255+1);
  let green=Math.floor(Math.random()*255+1);
  let blue=Math.floor(Math.random()*255+1);
  let color=`rgb(${red},${green},${blue})`;
   document.body.style.backgroundColor=color;
  },1000);
});
stop.addEventListener('click',function(){
  clearInterval(id);
  working=true;
});
