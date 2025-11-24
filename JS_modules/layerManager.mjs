export function layerManager(canvas) {

    function refreshLayers() {
        layers.innerHTML = "";
        canvas.getObjects().forEach((o, i) => {
            const div = document.createElement("div");
            div.className = "flex justify-between bg-gray-100 p-2 rounded";
            div.innerHTML = `
            <span>${o.type}</span>
            <button data-i="${i}" class="px-2 py-1 bg-gray-300 rounded">Select</button>
          `;
            div.querySelector("button").onclick = () => {
                canvas.setActiveObject(o);
                canvas.requestRenderAll();
            };
            layers.appendChild(div);
        });
    }
    canvas.on("object:added", refreshLayers);
    canvas.on("object:removed", refreshLayers);
    canvas.on("object:modified", refreshLayers);
    return refreshLayers()
}