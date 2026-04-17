const API = "http://localhost:3000/produtos";

async function carregar() {
  try {
    const res = await fetch(API);
    const produtos = await res.json();

    const lista = document.getElementById("lista");
    if (!lista) return;

    lista.innerHTML = "";

    produtos.forEach(p => {

      const status =
        p.quantidade <= p.estoque_min
          ? `<span class="status-baixo">Estoque Baixo</span>`
          : `<span class="status-ok">OK</span>`;

      lista.innerHTML += `
        <div class="linha">
          <span>${p.nome}</span>
          <span><span class="badge">${p.categoria}</span></span>
          <span>${p.quantidade}</span>
          <span>${p.estoque_min}</span>
          <span>${formatarData(p.validade)}</span>
          <span>${status}</span>
          <span>
            <button class="btn-edit" onclick="abrirModal(${p.id})">Editar</button>
            <button class="btn-delete" onclick="deletar(${p.id})">Excluir</button>
          </span>
        </div>
      `;
    });

  } catch (erro) {
    console.error("Erro ao carregar produtos:", erro);
  }
}

function formatarData(data) {
  if (!data) return "-";
  return new Date(data).toLocaleDateString("pt-BR");
}

async function deletar(id) {
  const confirmar = confirm("Tem certeza que deseja excluir?");
  if (!confirmar) return;

  try {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    carregar();
  } catch (erro) {
    console.error("Erro ao deletar:", erro);
  }
}

function abrirModal(id) {
  const linhas = document.querySelectorAll(".linha");

  let produto = null;

  linhas.forEach(l => {
    if (l.innerHTML.includes(`deletar(${id})`)) {
      const spans = l.querySelectorAll("span");

      produto = {
        id,
        nome: spans[0].innerText,
        categoria: spans[1].innerText,
        quantidade: spans[2].innerText,
        estoque_min: spans[3].innerText,
        validade: spans[4].innerText
      };
    }
  });

  if (!produto) return;

  document.getElementById("modal").style.display = "block";

  document.getElementById("edit-id").value = produto.id;
  document.getElementById("edit-nome").value = produto.nome;
  document.getElementById("edit-categoria").value = produto.categoria;
  document.getElementById("edit-quantidade").value = produto.quantidade;
  document.getElementById("edit-estoque_min").value = produto.estoque_min;
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";
}

async function salvarEdicao() {
  const id = document.getElementById("edit-id").value;

  const produto = {
    nome: document.getElementById("edit-nome").value,
    categoria: document.getElementById("edit-categoria").value,
    quantidade: Number(document.getElementById("edit-quantidade").value),
    estoque_min: Number(document.getElementById("edit-estoque_min").value),
    validade: document.getElementById("edit-validade").value
  };

  try {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(produto)
    });

    fecharModal();
    carregar();

  } catch (erro) {
    console.error("Erro ao editar:", erro);
  }
}

const form = document.getElementById("form");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const produto = {
      nome: document.getElementById("nome").value,
      categoria: document.getElementById("categoria").value,
      quantidade: Number(document.getElementById("quantidade").value),
      estoque_min: Number(document.getElementById("estoque_min").value),
      validade: document.getElementById("validade").value
    };

    try {
      await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(produto)
      });

      alert("Produto cadastrado com sucesso!");
      window.location.href = "index.html";

    } catch (erro) {
      console.error("Erro ao cadastrar:", erro);
      alert("Erro ao cadastrar produto");
    }
  });
}

carregar();