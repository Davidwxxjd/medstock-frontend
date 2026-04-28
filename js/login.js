function entrar() {

    let login = document.getElementById("login").value;
    let senha = document.getElementById("senha").value;

    if (!login || !senha) {
        document.getElementById("erro").innerText = "Preencha todos os campos";
        return;
    }

    fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ login, senha })
    })
    .then(res => {
        if (!res.ok) throw new Error("Login inválido");
        return res.json();
    })
    .then(user => {
        localStorage.setItem("usuario", JSON.stringify(user));
        window.location.href = "dashboard.html";
    })
    .catch(err => {
        document.getElementById("erro").innerText = err.message;
    });
}