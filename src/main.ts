
const canvas : HTMLCanvasElement = document.getElementById("fsmCanvas") as HTMLCanvasElement;

function draw() {
    // var canvas : HTMLCanvasElement = document.getElementById('fsmCanvas') as HTMLCanvasElement;
    // var message : string = "This canvas is " + canvas.height + " pixel high and " + canvas.width + " pixel wide.";
    // var context : CanvasRenderingContext2D = canvas.getContext('2d') as CanvasRenderingContext2D;
    // context.font = "20px Arial";
    // context.fillText(message, 15, 70);
    
    const ctx : CanvasRenderingContext2D = canvas.getContext("2d") as CanvasRenderingContext2D;

    ctx.fillStyle = "rgb(200 0 0)";
    ctx.fillRect(140.75, 4, 50, 50);

    //ctx.fillStyle = "rgb(0 0 200 / 50%)";
    //ctx.fillRect(30, 30, 50, 50);

}

canvas.addEventListener('mousedown', onMouseClickEventListener);

function onMouseClickEventListener(e : Event) {
    calculateCanvasMousePosition(canvas, e as MouseEvent);
}
//Calculate the location of the mouse relative to the canvas
function calculateCanvasMousePosition(canvas : HTMLCanvasElement, mouseEvent : MouseEvent) {
    var canvasRect = canvas.getBoundingClientRect();
    var x = mouseEvent.clientX - canvasRect.left;
    var y = mouseEvent.clientY - canvasRect.top;
    var ctx : CanvasRenderingContext2D = canvas.getContext("2d") as CanvasRenderingContext2D;
    console.log("Mouse down event: " + mouseEvent);
    console.log("Mouse down on canvas: " + x + ", " + y);

    ctx.fillStyle = "rgb(200 0 0)";
    ctx.fillRect(x, y, 10, 10);
}


draw();
