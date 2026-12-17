// Para buscar o botão à página HTML para o JavaScript poder mexer nele.
const button = document.getElementById('clickBtn');

// Create a variable to control the size (1 means 100% of the normal size)
let buttonScale = 1;

function getRandomColor() {
    // To change the color of the page HTML to random.
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Add something to button click
button.addEventListener('click', function(){
    // Change the background color to the random
    document.body.style.backgroundColor = getRandomColor();

    // Increase the button size on each click
    buttonScale += 0.1; // Adds 0.1 (increase 10% of the original size on each click)

    button.style.transform = `scale(${buttonScale})`;
});