export function bgRemoval(canvas) {
    const btnBgRemove = document.getElementById("btnBgRemove");
    const bgColorPicker = document.getElementById("bgColorPicker");
    const bgTolerance = document.getElementById("bgTolerance");
    const tolValue = document.getElementById("tolValue");
    const btnSampleColor = document.getElementById("btnSampleColor");

    if (bgTolerance && tolValue) {
        bgTolerance.oninput = () => {
            tolValue.textContent = bgTolerance.value;
        };
    }

    btnBgRemove.onclick = () => {
        const o = canvas.getActiveObject();
        if (!o || o.type !== "image") {
            alert("Select an image first!");
            return;
        }

        btnBgRemove.textContent = "Processing...";
        btnBgRemove.disabled = true;

        const raw = parseInt(bgTolerance.value || "40", 10);
        const distanceNormalized = Math.min(1, Math.max(0, raw / 255));

        const filter = new fabric.Image.filters.RemoveColor({
            color: bgColorPicker.value,
            distance: distanceNormalized
        });

        o.filters = [filter];
        o.applyFilters();
        canvas.requestRenderAll();

        btnBgRemove.textContent = "Remove Background";
        btnBgRemove.disabled = false;
    };

}