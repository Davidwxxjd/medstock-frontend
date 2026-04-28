const lista = document.getElementById("listaInsumos");

const nome = document.getElementById("nome");
const tipo = document.getElementById("tipo");
const tamanho = document.getElementById("tamanho");
const material = document.getElementById("material");
const quantidade = document.getElementById("quantidade");
const minimo = document.getElementById("minimo");

function salvar() {

    if (!nome.value || !quantidade.value) {
        alert("Campos obrigatórios!");
        return;
    }

    fetch("http://localhost:8080/api/insumos", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            nome: nome.value,
            tipo: tipo.value,
            tamanho: tamanho.value,
            material: material.value,
            quantidade: quantidade.value,
            estoqueMinimo: minimo.value
        })
    })
    .then(() => {
        limpar();
        carregar();
    });
}

function carregar() {
    fetch("http://localhost:8080/api/insumos")
    .then(res => res.json())
    .then(data => {
        lista.innerHTML = "";

        data.forEach(i => {
            const div = document.createElement("div");
            div.className = "item-insumo";

            div.innerHTML = `
                <span>${i.nome} (${i.quantidade})</span>
                <button class="btn-excluir" onclick="excluir(${i.idInsumo})">X</button>
            `;

            lista.appendChild(div);
        });
    });
}

function excluir(id) {
    fetch(`http://localhost:8080/api/insumos/${id}`, {
        method: "DELETE"
    }).then(carregar);
}

function limpar() {
    document.querySelectorAll("input").forEach(i => i.value = "");
}

/* BOTÃO VOLTAR */
function voltar() {
    window.location.href = "dashboard.html";
}

carregar();