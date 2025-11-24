export const canvas = new fabric.Canvas("c", {
  preserveObjectStacking: true,
  selection: true,
});

export function canvasResize(canvas) {

  const canvasW = document.getElementById("canvasW");
  const canvasH = document.getElementById("canvasH");

  btnResize.onclick = () => {
    canvas.setWidth(parseInt(canvasW.value));
    canvas.setHeight(parseInt(canvasH.value));
    canvas.requestRenderAll();
  };
  btnFit.onclick = () => {
    canvas.setZoom(1);
    canvas.requestRenderAll();
  };
}