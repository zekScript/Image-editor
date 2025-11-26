export const canvas = new fabric.Canvas("c", {
  preserveObjectStacking: true,
  selection: true,
});

// Initialize canvas size
function resizeCanvas() {
  const container = canvas.wrapperEl.parentElement;
  const ratio = canvas.getWidth() / canvas.getHeight();
  const containerWidth = container.clientWidth;
  const containerHeight = container.clientHeight;
  
  const scale = containerWidth / canvas.getWidth();
  const zoom = canvas.getZoom() * scale;
  
  canvas.setDimensions({
    width: containerWidth,
    height: containerHeight
  });
  
  canvas.setViewportTransform([zoom, 0, 0, zoom, 0, 0]);
}

// Set initial size
resizeCanvas();

// Add resize listener
window.addEventListener('resize', resizeCanvas);

// Alternative: If you want to maintain aspect ratio and scale objects
export function makeCanvasResponsive(canvas) {
  function resize() {
    const container = canvas.wrapperEl.parentElement;
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    canvas.setWidth(width);
    canvas.setHeight(height);
    canvas.renderAll();
  }
  
  resize();
  window.addEventListener('resize', resize);
  
  // Return cleanup function
  return () => window.removeEventListener('resize', resize);
}

// Usage: makeCanvasResponsive(canvas);

// Your existing resize function (updated)
export function canvasResize(canvas) {
  const canvasW = document.getElementById("canvasW");
  const canvasH = document.getElementById("canvasH");
  const btnResize = document.getElementById("btnResize");
  const btnFit = document.getElementById("btnFit");

  if (btnResize) {
    btnResize.onclick = () => {
      const width = parseInt(canvasW.value);
      const height = parseInt(canvasH.value);
      
      if (width < 1000) {
        return alert("Width cant be below 1000");
      }
      
      canvas.setWidth(width);
      canvas.setHeight(height);
      canvas.requestRenderAll();
    };
  }
  
  if (btnFit) {
    btnFit.onclick = () => {
      canvas.setZoom(1);
      canvas.requestRenderAll();
    };
  }
}