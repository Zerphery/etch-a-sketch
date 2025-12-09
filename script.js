const button=document.querySelector("button");
button.addEventListener("click",(event)=>{
    document.body.removeChild(document.querySelector(".container"));
    const dim=prompt("Enter dimension (max:100)",16);
    if(dim>100){
        drawGrid(100);
    }else{
        drawGrid(dim);
    }
});
function drawGrid(dim){
    const container=document.createElement("div");
    container.className="container";
    for(let j=0;j<dim;j++){
        const row=document.createElement("div");
        row.className="row";
        for(let i=0;i<dim;i++){
            const box=document.createElement("div");
            box.className="box";
            box.addEventListener("mouseover",(event)=>{
                const red=Math.random()*255;
                const blue=Math.random()*255;
                const green=Math.random()*255;
                box.style.backgroundColor="rgb("+red+","+green+","+blue+")";
                box.style.opacity=parseFloat(getComputedStyle(box).opacity)+0.1;
            });
            row.appendChild(box);
        }
        container.appendChild(row);
    }
    document.body.appendChild(container);
}
drawGrid(16);