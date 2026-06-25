// Validação simples do formulário de reservas
document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("formReserva");
    const mensagem = document.getElementById("mensagemReserva");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const data = document.getElementById("data").value;
        const hora = document.getElementById("hora").value;
        const pessoas = document.getElementById("pessoas").value;
        const telefone = document.getElementById("telefone").value.trim();

        if (!nome || !data || !hora || !pessoas || !telefone) {
            mostrarMensagem("Por favor, preencha todos os campos obrigatórios.", "erro");
            return;
        }

        // Em produção, este formulário enviaria os dados para um servidor.
        mostrarMensagem(
            `Obrigado, ${nome}! A sua reserva para ${pessoas} pessoa(s) no dia ${formatarData(data)} às ${hora} foi registada. Entraremos em contacto pelo número ${telefone} para confirmar.`,
            "sucesso"
        );

        formulario.reset();
    });

    function mostrarMensagem(texto, tipo) {
        mensagem.textContent = texto;
        mensagem.className = "mensagem-estado " + tipo;
    }

    function formatarData(valor) {
        const [ano, mes, dia] = valor.split("-");
        return `${dia}/${mes}/${ano}`;
    }
});
