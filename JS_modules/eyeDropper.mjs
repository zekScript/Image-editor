export function eyeDropper(canvas) {

    let eyedropperEnabled = false;
    const magnifier = document.getElementById("magnifier");
    let eyedropTarget = null;
    let savedObjectStates = null;
    let savedCanvasSelection = null;
    let savedCursor = null;

    function readRenderedPixelAt(canvasX, canvasY, targetObject) {
        if (!targetObject) return null;
        const objects = canvas.getObjects();
        savedObjectStates = objects.map(o => ({ obj: o, visible: o.visible, selectable: o.selectable, evented: o.evented }));

        objects.forEach(o => {
            o.visible = (o === targetObject);
            o.selectable = false;
            o.evented = false;
        });

        canvas.requestRenderAll();

        const lower = canvas.lowerCanvasEl;
        const rect = lower.getBoundingClientRect();
        const ratioX = lower.width / rect.width;
        const ratioY = lower.height / rect.height;
        const pixelRatio = (ratioX + ratioY) / 2;

        const bx = Math.floor(canvasX * pixelRatio);
        const by = Math.floor(canvasY * pixelRatio);

        let pixel = null;
        try {
            const ctx = lower.getContext("2d");
            const data = ctx.getImageData(bx, by, 1, 1).data;
            pixel = data;
        } catch (err) {
            pixel = null;
        }

        savedObjectStates.forEach(s => {
            s.obj.visible = s.visible;
            s.obj.selectable = s.selectable;
            s.obj.evented = s.evented;
        });
        canvas.requestRenderAll();

        return pixel;
    }

    btnSampleColor.onclick = () => {
        const o = canvas.getActiveObject();
        if (!o || o.type !== "image") {
            alert("Select an image first!");
            return;
        }

        eyedropTarget = o;
        savedCanvasSelection = canvas.selection;
        savedCursor = canvas.defaultCursor;
        canvas.selection = false;
        canvas.defaultCursor = "crosshair";
        canvas.getObjects().forEach(obj => {
            obj.origSelectable = obj.selectable;
            obj.origEvented = obj.evented;
            obj.selectable = false;
            obj.evented = false;
        });

        eyedropperEnabled = true;
        if (magnifier) magnifier.style.display = "block";
        btnSampleColor.textContent = "Hover & click to pick";
        btnSampleColor.classList.add("bg-yellow-300");
    };

    function cancelEyedropper() {
        eyedropperEnabled = false;
        if (magnifier) magnifier.style.display = "none";
        canvas.getObjects().forEach(obj => {
            if (typeof obj.origSelectable !== "undefined") obj.selectable = obj.origSelectable;
            if (typeof obj.origEvented !== "undefined") obj.evented = obj.origEvented;
            delete obj.origSelectable;
            delete obj.origEvented;
        });
        if (typeof savedCanvasSelection !== "undefined") canvas.selection = savedCanvasSelection;
        if (typeof savedCursor !== "undefined") canvas.defaultCursor = savedCursor;
        btnSampleColor.textContent = "Pick color from image";
        btnSampleColor.classList.remove("bg-yellow-300");
        canvas.requestRenderAll();
        eyedropTarget = null;
    }

    canvas.on("mouse:move", (opt) => {
        if (!eyedropperEnabled || !eyedropTarget) return;
        const p = canvas.getPointer(opt.e, true);
        const pixel = readRenderedPixelAt(p.x, p.y, eyedropTarget);

        if (!pixel || !magnifier) return;

        const [r, g, b, a] = pixel;
        const zoomCanvas = document.createElement("canvas");
        zoomCanvas.width = 48;
        zoomCanvas.height = 48;
        const zctx = zoomCanvas.getContext("2d");
        zctx.imageSmoothingEnabled = false;
        zctx.fillStyle = `rgba(${r},${g},${b},${(a || 255) / 255})`;
        zctx.fillRect(0, 0, 48, 48);
        magnifier.style.left = (opt.e.clientX + 18) + "px";
        magnifier.style.top = (opt.e.clientY + 18) + "px";
        magnifier.style.backgroundImage = `url(${zoomCanvas.toDataURL()})`;
        magnifier.style.borderColor = `rgb(${r},${g},${b})`;
    });

    canvas.on("mouse:down", (opt) => {
        if (!eyedropperEnabled || !eyedropTarget) return;
        const p = canvas.getPointer(opt.e, true);
        const pixel = readRenderedPixelAt(p.x, p.y, eyedropTarget);
        if (!pixel) {
            cancelEyedropper();
            return;
        }
        const [r, g, b] = pixel;
        const hex = "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("");
        if (bgColorPicker) bgColorPicker.value = hex;
        cancelEyedropper();
        try { canvas.setActiveObject(eyedropTarget); } catch (e) { }
    });

    window.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape" && eyedropperEnabled) cancelEyedropper();
    });

}