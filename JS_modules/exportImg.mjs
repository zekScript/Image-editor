export function exportImg(canvas){
     btnExport.onclick = () => {
        const data = canvas.toDataURL({ format: "png" });
        const a = document.createElement("a");
        a.href = data;
        a.download = "mug-design.png";
        a.click();
      };
}