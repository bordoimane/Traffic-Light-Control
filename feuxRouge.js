const color=document.getElementById("color");
    let strate =0; 
 


let lights=["🔴","🟠","🟢"];
let index=0;
setInterval(()=>
{
  color.textContent=lights[index];
  //console.clear();
  //index=(index+1)%lights.length;
  index++;
  if (index === lights.length) {
    index = 0; // revenir au début
  }
}
  ,8000);