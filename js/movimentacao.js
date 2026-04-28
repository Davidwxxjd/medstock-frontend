function carregarInsumos() {
    fetch("http://localhost:8080/api/insumos")
    .then(res => res.json())
    .then(data => {
        data.forEach(i => {
            insumo.innerHTML += `<option value="${i.idInsumo}">${i.nome}</option>`;
        });
    });
}

function registrar() {

    let usuario = JSON.parse(localStorage.getItem("usuario"));

    if (!quantidade.value) {
        alert("Informe quantidade");
        return;
    }

    fetch("http://localhost:8080/api/movimentacoes", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            tipoMovimentacao: tipo.value,
            quantidade: quantidade.value,
            finalidade: finalidade.value,
            usuario: { idUsuario: usuario.idUsuario },
            insumo: { idInsumo: insumo.value }
        })
    })
    .then(() => alert("Registrado!"));
}

carregarInsumos();