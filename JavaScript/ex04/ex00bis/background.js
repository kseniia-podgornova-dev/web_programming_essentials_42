// Criar uma variável para controlar o tamanho
let buttonScale = 1;

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Usar o jQuery ($) para selecionar o botão e adicionar o evento de clique
$('#clickBtn').on('click', function() {
    // 1. Mudar a cor de fundo do body
    $('body').css('background-color', getRandomColor());

    // 2. Aumentar o tamanho do botão
    buttonScale += 0.1;
    
    // Aplicar a escala ao botão usando a função .css() do jQuery
    $(this).css('transform', `scale(${buttonScale})`);
});