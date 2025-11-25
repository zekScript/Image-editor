import { layerManager } from "./layerManager.mjs";

export function undoRedo(canvas) {

    function refreshLayers(){
        return layerManager(canvas)
    }

    const btnUndo = document.getElementById("btnUndo");
    const btnRedo = document.getElementById("btnRedo");
    const undoStack = [];
    const redoStack = [];
    let isUndoingRedoing = false;

    // Save current canvas state to a stack
    function saveState(stack, keepRedo = false) {
        if (isUndoingRedoing) return; // don't save while undoing/redoing
        if (!keepRedo) redoStack.length = 0; // clear redo stack unless specified
        const json = canvas.toJSON();
        // Avoid duplicate consecutive states
        if (stack.length && JSON.stringify(stack[stack.length - 1]) === JSON.stringify(json)) return;
        stack.push(json);
    }

    // Undo function
    function undo() {
        if (undoStack.length === 0) return;
        isUndoingRedoing = true;

        // Save current state for redo
        const currentState = canvas.toJSON();
        redoStack.push(currentState);

        // Load last state from undo stack
        const prevState = undoStack.pop();
        canvas.loadFromJSON(prevState, () => {
            canvas.renderAll();
            refreshLayers();
            isUndoingRedoing = false;
        });
    }

    // Redo function
    function redo() {
        if (redoStack.length === 0) return;
        isUndoingRedoing = true;

        // Save current state for undo
        const currentState = canvas.toJSON();
        undoStack.push(currentState);

        // Load last state from redo stack
        const nextState = redoStack.pop();
        canvas.loadFromJSON(nextState, () => {
            canvas.renderAll();
            refreshLayers();
            isUndoingRedoing = false;
        });
    }

    // Attach buttons
    btnUndo.onclick = undo;
    btnRedo.onclick = redo;

    // Save initial state once canvas is ready
    saveState(undoStack, true);

    // Save state on object changes
    canvas.on("object:added", () => saveState(undoStack));
    canvas.on("object:modified", () => saveState(undoStack));
    canvas.on("object:removed", () => saveState(undoStack));

}