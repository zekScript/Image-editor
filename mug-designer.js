import { importImgLocal } from "./JS_modules/importImgLocal.mjs";
import { canvas } from "./JS_modules/canvas.mjs";
import { importImgURL } from "./JS_modules/importImgURL.mjs";
import { TextAndShapes } from "./JS_modules/TextAndShapes.mjs";
import { propertiesPanel } from "./JS_modules/propertiesPanel.mjs";
import { fontFamily } from "./JS_modules/fontFamily.mjs";
import { bgRemoval } from "./JS_modules/bgRemoval.mjs";
import { eyeDropper } from "./JS_modules/Eyedropper.mjs";
import { liveFilters } from "./JS_modules/liveFilters.mjs";
import { layerManager } from "./JS_modules/layerManager.mjs";
// import { canvasResize } from "./JS_modules/canvas.mjs";
import { objArrangement } from "./JS_modules/objArrangement.mjs";
import { exportImg } from "./JS_modules/exportImg.mjs";
import { undoRedo } from "./JS_modules/undoRedo.mjs";

window.onload = () => {

  importImgLocal(canvas);
  importImgURL(canvas);
  TextAndShapes(canvas);
  propertiesPanel(canvas);
  fontFamily(canvas);
  bgRemoval(canvas);
  eyeDropper(canvas);
  liveFilters(canvas);
  layerManager(canvas);
  objArrangement(canvas);
  exportImg(canvas);
  // canvasResize(canvas);
  undoRedo(canvas);

};


console.log("Script is ready")