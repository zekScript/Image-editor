export function TextAndShapes(canvas){
    const btnAddText = document.getElementById("btnAddText");
    const btnAddRect = document.getElementById("btnAddRect");

      btnAddText.onclick = () => {
        const t = new fabric.Textbox("Double click to edit", {
          left: 100,
          top: 100,
          fontSize: 40,
          fill: "#000000",
          editable: true,
          // fontFamily: "Arial",
        });
        canvas.add(t).setActiveObject(t);
      };
    
      btnAddRect.onclick = () => {
        const r = new fabric.Rect({
          left: 120,
          top: 120,
          width: 200,
          height: 150,
          fill: "#cccccc",
        });
        canvas.add(r).setActiveObject(r);
      };
}