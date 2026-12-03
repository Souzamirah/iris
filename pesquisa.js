/* ==========================================================
   ÍRIS — Busca nas dúvidas frequentes
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const campo = document.getElementById("busca-duvidas");
    const botao = document.getElementById("buscar-duvidas");
    if (!campo) return;

    const itens = Array.from(document.querySelectorAll(".acordeao-item"));
    const vazio = document.querySelector(".sem-resultado");

    function normalizar(texto) {
        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }

    function filtrar() {
        const termo = normalizar(campo.value.trim());
        let encontrados = 0;

        itens.forEach(function (item) {
            const texto = normalizar(item.textContent);
            const visivel = termo === "" || texto.includes(termo);
            item.style.display = visivel ? "" : "none";
            if (visivel) encontrados++;

            if (!visivel) {
                item.classList.remove("aberto");
                const pergunta = item.querySelector(".acordeao-pergunta");
                if (pergunta) pergunta.setAttribute("aria-expanded", "false");
            }
        });

        if (vazio) vazio.style.display = encontrados === 0 ? "block" : "none";
    }

    campo.addEventListener("input", filtrar);
    if (botao) botao.addEventListener("click", filtrar);
});
