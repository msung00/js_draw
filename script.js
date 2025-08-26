const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('colorPicker');
const lineWidthInput = document.getElementById('lineWidth');
const brushButton = document.getElementById('brushButton');
const eraserButton = document.getElementById('eraserButton');
const clearButton = document.getElementById('clearButton');
const saveButton = document.getElementById('saveButton');
const undoButton = document.getElementById('undoButton');
const redoButton = document.getElementById('redoButton');

let isDrawing = false;
let lastX = 0;
let lastY = 0;
let isEraser = false;

let history = [];
let redoStack = [];

function saveState() {
    redoStack = [];
    redoButton.disabled = true;
    history.push(canvas.toDataURL());
    undoButton.disabled = false;
}

function undo() {
    if (history.length > 0) {
        redoStack.push(history.pop());
        redoButton.disabled = false;
        
        const previousState = history.length > 0 ? history[history.length - 1] : null;
        
        if (previousState) {
            const img = new Image();
            img.src = previousState;
            img.onload = () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0);
            };
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    if (history.length === 0) {
        undoButton.disabled = true;
    }
}

function redo() {
    if (redoStack.length > 0) {
        const nextState = redoStack.pop();
        history.push(nextState);
        undoButton.disabled = false;
        
        const img = new Image();
        img.src = nextState;
        img.onload = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
        };
    }
    
    if (redoStack.length === 0) {
        redoButton.disabled = true;
    }
}

function startDrawing(e) {
    isDrawing = true;
    [lastX, lastY] = [e.offsetX, e.offsetY];
}

function draw(e) {
    if (!isDrawing) return;

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(e.offsetX, e.offsetY);
    
    ctx.strokeStyle = isEraser ? 'white' : colorPicker.value;
    ctx.lineWidth = lineWidthInput.value;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    [lastX, lastY] = [e.offsetX, e.offsetY];
}

function stopDrawing() {
    if (isDrawing) {
        saveState();
    }
    isDrawing = false;
}

function setBrushMode() {
    isEraser = false;
    brushButton.classList.add('active');
    eraserButton.classList.remove('active');
    canvas.style.cursor = 'crosshair';
}

function setEraserMode() {
    isEraser = true;
    eraserButton.classList.add('active');
    brushButton.classList.remove('active');
    canvas.style.cursor = 'cell';
}

function clearCanvas() {
    if (confirm('정말로 모든 그림을 지우시겠습니까?')) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        history = [];
        redoStack = [];
        undoButton.disabled = true;
        redoButton.disabled = true;
        saveState();
    }
}

function saveCanvas() {
    const link = document.createElement('a');
    link.download = `my-drawing-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
}

window.addEventListener('load', () => {
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveState();
});

canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseout', stopDrawing);

brushButton.addEventListener('click', setBrushMode);
eraserButton.addEventListener('click', setEraserMode);
clearButton.addEventListener('click', clearCanvas);
saveButton.addEventListener('click', saveCanvas);
undoButton.addEventListener('click', undo);
redoButton.addEventListener('click', redo);