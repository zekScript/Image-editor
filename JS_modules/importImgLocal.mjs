export function importImgLocal(canvas) {


  const fileImage = document.getElementById("fileImage");


  fileImage.onchange = (e) => {
    const f = e.target.files[0];
    if (!f) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      fabric.Image.fromURL(
        evt.target.result,
        (img) => {
          img.set({ left: 100, top: 100, selectable: true });
          canvas.add(img).setActiveObject(img);
        },
        { crossOrigin: "anonymous" }
      );
    };
    reader.readAsDataURL(f);
  };

}