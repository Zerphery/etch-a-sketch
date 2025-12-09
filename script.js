function drawGrid(dim){
    for(let j=0;j<dim;j++){
        const row=document.createElement("div");
        row.className="row";
        for(let i=0;i<dim;i++){
            const box=document.createElement("div");
            box.className="box";
            box.addEventListener("mouseover",(event)=>{box.style.backgroundColor="red"})
            row.appendChild(box);
        }
        document.body.appendChild(row);
    }
}
drawGrid(16);