const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('colorPicker');
const lineWidthInput = document.getElementById('lineWidth');
const brushButton = document.getElementById('brushButton');
const eraserButton = document.getElementById('eraserButton');
const clearButton = document.getElementById('clearButton');

let isDrawing = false;
let lastX = 0;
let lastY = 0;
let isEraser = false;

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
    }
}

canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseout', stopDrawing);

brushButton.addEventListener('click', setBrushMode);
eraserButton.addEventListener('click', setEraserMode);
clearButton.addEventListener('click', clearCanvas);