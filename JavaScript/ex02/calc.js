const leftInput = document.getElementById('leftInput');
const operatorSelect = document.getElementById('operatorSelect');
const rightInput = document.getElementById('rightInput');
const submitBtn = document.getElementById('submitBtn');

submitBtn.addEventListener('click', function() {

    const num1 = Number(leftInput.value);
    const num2 = Number(rightInput.value);
    const operator = operatorSelect.value;

// VALIDAÇÃO 1: Verificar se os campos estão vazios ou se contêm números negativos ou decimais
    // Number.isInteger garante que é inteiro, e >= 0 garante que é positivo
    if (
        leftInput.value === "" || rightInput.value === "" ||
        !Number.isInteger(num1) || !Number.isInteger(num2) ||
        num1 < 0 || num2 < 0
    ) {
        alert("Error :(");
        return; // Interrompe a execução aqui
    }

    // VALIDAÇÃO 2: Divisão ou Módulo por zero
    if ((operator === '/' || operator === '%') && num2 === 0) {
        alert("It's over 9000!");
        return; // Interrompe a execução aqui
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