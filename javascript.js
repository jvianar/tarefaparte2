const API_URL = "https://jsonplaceholder.typicode.com/users";

function initForm() {
  const form = document.getElementById("form-envio");
  const button = document.getElementById("btn-enviar");
  const statusEl = document.getElementById("status-form");

  if (!form || !button || !statusEl) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (button.disabled) return;

    const textoOriginal = button.textContent;
    button.disabled = true;
    button.textContent = "Aguarde...";
    statusEl.textContent = "";

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      statusEl.textContent = "Dados enviados com sucesso!";
      form.reset();
    } catch {
      statusEl.textContent = "Erro ao enviar os dados. Tente novamente.";
    } finally {
      button.disabled = false;
      button.textContent = textoOriginal;
    }
  });
}

function criarElementoCliente(usuario) {
  const card = document.createElement("article");
  card.className = "card-cliente";

  const nome = document.createElement("h3");
  nome.textContent = usuario.name;

  const empresa = document.createElement("p");
  empresa.textContent = `Empresa: ${usuario.company?.name ?? "Não informada"}`;

  const cidade = document.createElement("p");
  cidade.textContent = `Cidade: ${usuario.address?.city ?? "Não informada"}`;

  card.append(nome, empresa, cidade);
  return card;
}

async function carregarClientesConfianca(containerId = "lista-clientes") {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `<p class="status-loading">Buscando clientes...</p>`;

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const usuarios = await response.json();
    const clientesExibidos = usuarios.slice(0, 4);

    const lista = document.createElement("div");
    lista.className = "grid-clientes";

    clientesExibidos.forEach((usuario) => {
      lista.appendChild(criarElementoCliente(usuario));
    });

    container.replaceChildren(lista);
  } catch {
    container.innerHTML = `
      <p class="status-erro" role="alert">
        Não foi possível carregar os clientes no momento. Verifique sua conexão com a internet e tente novamente.
      </p>
    `;
  }
}

initForm();
carregarClientesConfianca("lista-clientes");