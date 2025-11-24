export function importImgURL(canvas) {
    const btnLoadUrl = document.getElementById("btnLoadUrl");

    btnLoadUrl.onclick = () => {
        const url = imgUrl.value;
        if (!url) return;

        if (url.toLowerCase().endsWith(".svg")) {
            fabric.loadSVGFromURL(
                url,
                (objects, options) => {
                    const svg = fabric.util.groupSVGElements(objects, options);
                    svg.set({ left: 100, top: 100 });
                    canvas.add(svg).setActiveObject(svg);
                },
                { crossOrigin: "anonymous" }
            );
            return;
        }

        fabric.Image.fromURL(
            url,
            (img) => {
                img.set({ left: 100, top: 100 });
                canvas.add(img).setActiveObject(img);
            },
            { crossOrigin: "anonymous" }
        );
    };

}