const balloon = document.getElementById('balloon');

let currentSize = 200; // Inicial size em px
const colors = [ 'red', 'green', 'blue'] // List of the color in the corret order
let colorIndex = 0; // Starts with indice 0 (Red)

// Helper function to update size and color
function updateBalloon() {
    balloon.style.width = currentSize + 'px';
    balloon.style.height = currentSize + 'px';
    balloon.style.backgroundColor = colors[colorIndex];
}

// Click event - Grow and advance color
balloon.addEventListener('click', function() {
    //Grow 10px with each click
    currentSize += 10;

    // If the size exceeds 420px, resets to original size (200px)
    if (currentSize > 420) {
        currentSize = 200;
    }

    // Updates the color in order above
    // The '%' operator loops back o the start at the end of the list
    colorIndex = (colorIndex + 1) % colors.length;

    updateBalloon();
});

// Mouse leave event (mouseleave): Shrink and revert color
balloon.addEventListener('mouseleave', function() {
    // Decreases by 5px, while ensuring it never drops below 200px (using Math.max)
    currentSize = Math.max(200, currentSize - 5);

    // Steps back in the color order (Reverse order)
    // Add the list length to avoid negative numbers in the calculation
    colorIndex = (colorIndex - 1 + colors.length) % colors.length;

    updateBalloon();
});

