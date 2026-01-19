const API_URL = 'https://crudcrud.com/api/3a11d4375afb48ba9de5dc0d8c1b9265/pessoa';

const form = document.getElementById('clientForm');
const list = document.getElementById('clientList');

// BUSCAR CLIENTES
async function loadClients() {
    const response = await fetch(API_URL);
    const clients = await response.json();

    list.innerHTML = '';

    clients.forEach(client => {
        const li = document.createElement('li');

        li.innerHTML = `
            <span>
                <strong>${client.name}</strong><br>
                ${client.email}
            </span>
            <button class="delete" data-id="${client._id}">
                Excluir
            </button>
        `;

        list.appendChild(li);
    });
}

// CADASTRAR CLIENTE
form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email })
    });

    form.reset();
    loadClients();
});

// EXCLUIR CLIENTE (delegação de evento)
list.addEventListener('click', async (event) => {
    if (event.target.classList.contains('delete')) {
        const id = event.target.getAttribute('data-id');

        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        loadClients();
    }
});

// Inicialização
loadClients();
function mostrarMensagemBoasVindas() {
    alert("Bem-Vindo ao nosso cadastro de clientes!");
}
setTimeout(mostrarMensagemBoasVindas, 5000);
console.log("Mensagem agendada para aparecer em 5 segundos...");