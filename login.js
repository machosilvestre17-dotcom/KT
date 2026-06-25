// Lógica de autenticação da área reservada.
//
// NOTA IMPORTANTE: esta validação é feita apenas no browser (lado do
// cliente), por isso serve só para fins de demonstração/escolar.
// Num sistema real, o utilizador e a senha devem ser verificados num
// servidor, nunca escritos diretamente no código JavaScript.

document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("formLogin");
    const mensagem = document.getElementById("mensagemLogin");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const usuario = document.getElementById("usuario").value.trim();
        const senha = document.getElementById("senha").value;

        if (usuario === "admin" && senha === "1234") {
            mensagem.textContent = "Login realizado com sucesso! A redirecionar...";
            mensagem.className = "mensagem-estado sucesso";

            sessionStorage.setItem("kitutesSessao", "ativa");

            setTimeout(function () {
                window.location.href = "admin.html";
            }, 900);
        } else {
            mensagem.textContent = "Utilizador ou senha incorretos.";
            mensagem.className = "mensagem-estado erro";
        }
    });
});
