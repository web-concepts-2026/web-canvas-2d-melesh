const canvas = document.querySelector("canvas"),
options = document.querySelectorAll(".option"),
sizeSlider = document.querySelector("#size"),
colorPicker = document.querySelector("#color-picker"),
clearCanvas = document.querySelector("#clear"),
ctx = canvas.getContext("2d");

let prevMouseX, prevMouseY, snapshot,
    isDrawing = false,
    selectedTool = "draw",
    brushWidth = 5,
    selectedColor = "#000";
const history = [];
const heart = new Image();
heart.crossOrigin = "Anonymous";
heart.src = "https://cdn-icons-png.flaticon.com/256/12561/12561659.png"
const setCanvasBackground = () => {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = selectedColor;
}


window.addEventListener("load", () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    setCanvasBackground();
});


const startDraw = (e) => {
    isDrawing = true;
    prevMouseX = e.offsetX;
    prevMouseY = e.offsetY;
    ctx.beginPath();
    ctx.moveTo(prevMouseX, prevMouseY);
    ctx.lineWidth = brushWidth;
    ctx.strokeStyle = selectedColor;
    ctx.fillStyle = selectedColor;
    snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    if (selectedTool === "heart") {
        draw({ offsetX: prevMouseX, offsetY: prevMouseY });
        e.preventDefault();
    }
}


const draw = (e) => {
    if (selectedTool === "heart") {
        ctx.drawImage(heart, e.offsetX, e.offsetY, 20, 20);
        return;
    }
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
}


const drawing = (e) => {
    if (!isDrawing) return;
    if (selectedTool !== "heart") {
        ctx.putImageData(snapshot, 0, 0);
    }

    if (selectedTool === "draw" || selectedTool === "erase") {
        ctx.strokeStyle = selectedTool === "erase"
        ? "#fff" : selectedColor;
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
 }
    else if (selectedTool == "undo") {
        if (paths.length > 0) {
            paths.pop();
            redraw();
    }
    }
    else {
        draw(e);
    }
}

const undo = () => {
    if (history.length === 0) return;
    ctx.putImageData(history.pop(), 0, 0);
};

options.forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.id === "undo") {
            undo();
            return;
        }
        if (btn.id === "clear") return;

        document.querySelector(".options .active")
            .classList.remove("active");
        btn.classList.add("active");
        selectedTool = btn.id;
    });
});

sizeSlider.addEventListener("change", () =>
    brushWidth = sizeSlider.value)

colorPicker.addEventListener("change", () => {
    selectedColor = colorPicker.value
    colorPicker.parentElement.click();
});

clearCanvas.addEventListener("click", () => {
    history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setCanvasBackground();
});

canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mousemove", drawing);
canvas.addEventListener("mouseup", () => {
    if (!isDrawing) return;
    history.push(snapshot);
    isDrawing = false;
});
