const $ftList = $('#ft_list');
const $newBtn = $('#newBtn');

// 1. CARREGAR TAREFAS DOS COOKIES AO ABRIR A PÁGINA
$(window).on('load', function() {
    const savedTasks = getCookie('ft_list');
    if (savedTasks) {
        try {
            const tasksArray = JSON.parse(savedTasks);
            // Inserir cada tarefa salva na lista (em ordem invertida para manter a correta ao usar prepend)
            tasksArray.reverse().forEach(taskText => {
                createTaskElement(taskText, false);
            });
        } catch (e) {
            console.error("Erro ao ler os cookies", e);
        }
    }
});

// 2. BOTÃO 'NEW': Abrir prompt e criar nova tarefa
$newBtn.on('click', function() {
    const taskText = prompt("Enter a new TO DO:");
    
    // Validar se não está vazio ou apenas preenchido com espaços
    if (taskText !== null && taskText.trim() !== "") {
        createTaskElement(taskText, true); // true para atualizar o cookie
    }
});

// 3. FUNÇÃO PARA CRIAR E ADICIONAR A TAREFA AO DOM
function createTaskElement(text, saveToCookieFlag) {
    // Criar a div com jQuery
    const $todoDiv = $('<div>').addClass('todo-item').text(text);

    // Evento de clique para remover a tarefa usando jQuery
    $todoDiv.on('click', function() {
        const confirmDelete = confirm("Do you want to remove this to-do item?");
        if (confirmDelete) {
            $todoDiv.remove(); // Remove o elemento do DOM diretamente
            saveAllTasksToCookie(); // Atualiza os cookies após apagar
        }
    });

    // Colocar no topo da lista usando .prepend() do jQuery
    $ftList.prepend($todoDiv);

    if (saveToCookieFlag) {
        saveAllTasksToCookie();
    }
}

// 4. FUNÇÃO PARA GUARDAR TODAS AS TAREFAS NUM COOKIE
function saveAllTasksToCookie() {
    const tasksArray = [];
    
    // Recolher o texto de todas as divs com a classe .todo-item
    $('#ft_list .todo-item').each(function() {
        tasksArray.push($(this).text());
    });

    // Guardar o array convertido em JSON num cookie válido por 1 ano
    const jsonString = JSON.stringify(tasksArray);
    document.cookie = "ft_list=" + encodeURIComponent(jsonString) + "; path=/; max-age=31536000";
}

// 5. FUNÇÃO AUXILIAR PARA LER UM COOKIE PELO NOME (Mete-se igual pois lê o documento)
function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) {
            return decodeURIComponent(c.substring(nameEQ.length, c.length));
        }
    }
    return null;
}