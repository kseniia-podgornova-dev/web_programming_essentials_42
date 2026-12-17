// Selecionar os elementos usando jQuery ($)
const $leftInput = $('#leftInput');
const $operatorSelect = $('#operatorSelect');
const $rightInput = $('#rightInput');
const $submitBtn = $('#submitBtn');

// Evento de clique com jQuery (.on)
$submitBtn.on('click', function() {
    // Usamos .val() para ir buscar o valor do input/select no jQuery
    const num1 = Number($leftInput.val());
    const num2 = Number($rightInput.val());
    const operator = $operatorSelect.val();

    // VALIDAÇÃO 1: Verificar se os campos estão vazios ou se contêm números negativos ou decimais
    if (
        $leftInput.val() === "" || $rightInput.val() === "" ||
        !Number.isInteger(num1) || !Number.isInteger(num2) ||
        num1 < 0 || num2 < 0
    ) {
        alert("Error :(");
        return;
    }

    // VALIDAÇÃO 2: Divisão ou Módulo por zero
    if ((operator === '/' || operator === '%') && num2 === 0) {
        alert("It's over 9000!");
        return;
    }

    // 3. Executar o cálculo consoante o operador escolhido
    let result;
    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            result = num1 / num2;
            break;
        case '%':
            result = num1 % num2;
            break;
    }

    // 4. Mostrar o resultado num alerta e na consola do browser
    alert("Resultado: " + result);
    console.log("Resultado da operação: " + result);
});

// 5. Temporizador: De 30 em 30 segundos (30000 milissegundos), mostra o pop-up
setInterval(function() {
    alert("Please, use me...");
}, 30000);