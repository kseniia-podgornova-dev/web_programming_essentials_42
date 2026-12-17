const ftList = document.getElementById('ft_list');
const newBtn = document.getElementById('newBtn');

// 1. CARREGAR TAREFAS DOS COOKIES AO ABRIR A PÁGINA
window.addEventListener('load', function() {
    const savedTasks = getCookie('ft_list');
    if (savedTasks) {
        try {
            const tasksArray = JSON.parse(savedTasks);
            // Inserir cada tarefa salva na lista
            tasksArray.forEach(taskText => {
                createTaskElement(taskText, false); // false para não duplicar no cookie ao carregar
            });
        } catch (e) {
            console.error("Erro ao ler os cookies", e);
        }
    }
});

// 2. BOTÃO 'NEW': Abrir prompt e criar nova tarefa
newBtn.addEventListener('click', function() {
    const taskText = prompt("Enter a new TO DO:");
    
    // Validar se não está vazio ou apenas preenchido com espaços
    if (taskText !== null && taskText.trim() !== "") {
        createTaskElement(taskText, true); // true para atualizar o cookie
    }
});

// 3. FUNÇÃO PARA CRIAR E ADICIONAR A TAREFA AO DOM
function createTaskElement(text, saveToCookieFlag) {
    const todoDiv = document.createElement('div');
    todoDiv.className = 'todo-item';
    todoDiv.textContent = text;

    // Evento de clique para remover a tarefa
    todoDiv.addEventListener('click', function() {
        const confirmDelete = confirm("Do you want to remove this to-do item?");
        if (confirmDelete) {
            ftList.removeChild(todoDiv);
            saveAllTasksToCookie(); // Atualiza os cookies após apagar
        }
    });

    // Colocar no topo da lista (prepend em vez de append)
    ftList.insertBefore(todoDiv, ftList.firstChild);

    if (saveToCookieFlag) {
        saveAllTasksToCookie();
    }
}

// 4. FUNÇÃO PARA GUARDAR TODAS AS TAREFAS NUM COOKIE
function saveAllTasksToCookie() {
    const taskDivs = ftList.getElementsByClassName('todo-item');
    const tasksArray = [];
    
    // Recolher o texto de todas as divs presentes no ft_list
    for (let i = 0; i < taskDivs.length; i++) {
        tasksArray.push(taskDivs[i].textContent);
    }

    // Guardar o array convertido em JSON num cookie válido por 1 ano
    const jsonString = JSON.stringify(tasksArray);
    document.cookie = "ft_list=" + encodeURIComponent(jsonString) + "; path=/; max-age=31536000";
}

// 5. FUNÇÃO AUXILIAR PARA LER UM COOKIE PELO NOME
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