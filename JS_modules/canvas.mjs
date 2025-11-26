export const canvas = new fabric.Canvas("c", {
  preserveObjectStacking: true,
  selection: true,
});

// export function canvasResize(canvas) {

//   const canvasW = document.getElementById("canvasW");
//   const canvasH = document.getElementById("canvasH");

//   btnResize.onclick = () => {
//     if(canvasW.value < 1000){
//       return alert("Width cant be below 1000")
//     }
//     canvas.setWidth(parseInt(canvasW.value));
//     canvas.setHeight(parseInt(canvasH.value));
//     canvas.requestRenderAll();
//   };
//   btnFit.onclick = () => {
//     canvas.setZoom(1);
//     canvas.requestRenderAll();
//   };
// }