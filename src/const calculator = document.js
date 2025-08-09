const calculator = document.querySelector('.calculator');
let isDragging = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;

calculator.addEventListener('mousedown', startDragging);
document.addEventListener('mousemove', drag);
document.addEventListener('mouseup', stopDragging);

function startDragging(e) {
    initialX = e.clientX - xOffset;
    initialY = e.clientY - yOffset;
    
    if (e.target === calculator) {
        isDragging = true;
    }
}

function drag(e) {
    if (isDragging) {
        e.preventDefault();
        
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;

        xOffset = currentX;
        yOffset = currentY;

        // Get canvas boundaries
        const canvas = document.querySelector('.canvas-container');
        const bounds = canvas.getBoundingClientRect();
        
        // Ensure calculator stays within canvas
        currentX = Math.min(Math.max(currentX, 0), bounds.width - calculator.offsetWidth);
        currentY = Math.min(Math.max(currentY, 0), bounds.height - calculator.offsetHeight);

        setTranslate(currentX, currentY);
    }
}

function stopDragging() {
    isDragging = false;
}

function setTranslate(xPos, yPos) {
    calculator.style.transform = `translate(${xPos}px, ${yPos}px)`;
}
