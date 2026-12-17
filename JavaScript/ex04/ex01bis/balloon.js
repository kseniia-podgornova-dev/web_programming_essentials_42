const $balloon = $('#balloon');

let currentSize = 200; // Initial size in px
const colors = ['red', 'green', 'blue']; // List of colors in order
let colorIndex = 0; // Starts with index 0 (Red)

// Helper function to update size and color using jQuery
function updateBalloon() {
    $balloon.css({
        'width': currentSize + 'px',
        'height': currentSize + 'px',
        'background-color': colors[colorIndex]
    });
}

// Click event - Grow and advance color
$balloon.on('click', function() {
    // Grow 10px with each click
    currentSize += 10;

    // If the size exceeds 420px, resets to original size (200px)
    if (currentSize > 420) {
        currentSize = 200;
    }

    // Updates the color in order
    colorIndex = (colorIndex + 1) % colors.length;

    updateBalloon();
});

// Mouse leave event (mouseleave) - Shrink and revert color
$balloon.on('mouseleave', function() {
    // Decreases by 5px, ensuring it never drops below 200px
    currentSize = Math.max(200, currentSize - 5);

    // Steps back in the color order
    colorIndex = (colorIndex - 1 + colors.length) % colors.length;

    updateBalloon();
});