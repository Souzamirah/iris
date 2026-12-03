/* ==========================================================
   ÍRIS — Comportamentos gerais do site
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* Sombra no cabeçalho ao rolar */
    const header = document.querySelector(".header");
    const botaoTopo = document.querySelector(".back-to-top");

    function aoRolar() {
        if (header) header.classList.toggle("rolado", window.scrollY > 10);
        if (botaoTopo) botaoTopo.classList.toggle("visible", window.scrollY > 400);
    }

    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();

    /* Menu mobile */
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".navigation");

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", function () {
            const aberto = nav.classList.toggle("menu-open");
            menuToggle.setAttribute("aria-expanded", String(aberto));
            menuToggle.textContent = aberto ? "×" : "☰";
        });

        nav.addEventListener("click", function (evento) {
            if (evento.target.tagName === "A") {
                nav.classList.remove("menu-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            }
        });
    }

    /* Marca o link da página atual */
    const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".navigation a").forEach(function (link) {
        if (link.getAttribute("href") === paginaAtual) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    /* Acordeão de dúvidas frequentes */
    document.querySelectorAll(".acordeao-pergunta").forEach(function (pergunta) {
        pergunta.addEventListener("click", function () {
            const item = pergunta.closest(".acordeao-item");
            const aberto = item.classList.toggle("aberto");
            pergunta.setAttribute("aria-expanded", String(aberto));
        });
    });

    /* Animação de entrada das seções */
    const elementos = document.querySelectorAll(".revelar");

    if ("IntersectionObserver" in window && elementos.length) {
        const observador = new IntersectionObserver(function (entradas, obs) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("mostrar");
                    obs.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.12 });

        elementos.forEach(function (el) { observador.observe(el); });
    } else {
        elementos.forEach(function (el) { el.classList.add("mostrar"); });
    }

    /* Voltar ao topo */
    if (botaoTopo) {
        botaoTopo.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* Ano atual no rodapé */
    const ano = document.getElementById("ano");
    if (ano) ano.textContent = new Date().getFullYear();
});
