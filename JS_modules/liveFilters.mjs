export function liveFilters(canvas) {

    const btnApplyFilters = document.getElementById("btnApplyFilters");
    const btnResetFilters = document.getElementById("btnResetFilters");



    btnApplyFilters.onclick = () => {
        const o = canvas.getActiveObject();
        if (!o || o.type !== "image") return;

        o.filters = [];

        const bright = parseInt(filterBrightness.value);
        const contrast = parseInt(filterContrast.value);

        o.filters.push(new fabric.Image.filters.Brightness({ brightness: bright / 100 }));
        o.filters.push(new fabric.Image.filters.Contrast({ contrast: contrast / 100 }));
        if (filterGray.checked) o.filters.push(new fabric.Image.filters.Grayscale());

        o.applyFilters();
        canvas.requestRenderAll();
    };

    btnResetFilters.onclick = () => {
        const o = canvas.getActiveObject();
        if (o && o.type === "image") {
            o.filters = [];
            o.applyFilters();
            canvas.requestRenderAll();
        }
    };

    function applyFiltersLive() {
        const o = canvas.getActiveObject();
        if (!o || o.type !== "image") return;

        const filters = [];
        filters.push(new fabric.Image.filters.Brightness({ brightness: parseInt(filterBrightness.value) / 100 }));
        filters.push(new fabric.Image.filters.Contrast({ contrast: parseInt(filterContrast.value) / 100 }));
        if (filterGray.checked) filters.push(new fabric.Image.filters.Grayscale());
        const blurVal = parseFloat(filterBlur.value);
        if (blurVal > 0) filters.push(new fabric.Image.filters.Blur({ blur: blurVal }));

        o.filters = filters;
        o.applyFilters();

        // Transparency: 0 (left) = fully opaque, 100 (right) = fully transparent
        o.opacity = 1 - parseFloat(filterTransparency.value) / 100;



        o.applyFilters();
        canvas.requestRenderAll();
    }

    [filterBrightness, filterContrast, filterGray, filterBlur, filterTransparency].forEach(el => {
        el.addEventListener("input", applyFiltersLive);
    });

    btnResetFilters.onclick = () => {
        const o = canvas.getActiveObject();
        if (o && o.type === "image") {
            filterBrightness.value = 0;
            filterContrast.value = 0;
            filterGray.checked = false;
            filterBlur.value = 0;
            filterTransparency.value = 0;
            applyFiltersLive();
        }
    };



}