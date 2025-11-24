export function objArrangement(canvas){

    const btnBring = document.getElementById("btnBring");
    const btnSend = document.getElementById("btnSend");
    const btnDuplicate = document.getElementById("btnDuplicate");
    const btnDelete = document.getElementById("btnDelete");

     btnBring.onclick = () => {
        const o = canvas.getActiveObject();
        if (o) canvas.bringForward(o);
      };
      btnSend.onclick = () => {
        const o = canvas.getActiveObject();
        if (o) canvas.sendBackwards(o);
      };
      btnDuplicate.onclick = () => {
        const o = canvas.getActiveObject();
        if (!o) return;
        o.clone(cl => {
          cl.left = o.left + 20;
          cl.top = o.top + 20;
          canvas.add(cl);
        });
      };
      btnDelete.onclick = () => {
        const o = canvas.getActiveObject();
        if (o) canvas.remove(o);
      };
    

}