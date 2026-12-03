/* ==========================================================
   ÍRIS — Quiz Mitos e Verdades
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const area = document.getElementById("quiz");
    if (!area) return;

    const perguntas = [
        {
          texto: "A menstruação é um sinal de que o corpo está \"limpando\" impurezas.",
          resposta: "mito",
          explicacao: "A menstruação é a eliminação da camada interna do útero quando não há gravidez. Não tem função de 'limpeza' do corpo."
        },
        {
          texto: "É normal sentir cólicas leves durante a menstruação.",
          resposta: "verdade",
          explicacao: "Cólicas leves são comuns, causadas pelas contrações do útero. Dor intensa que impede atividades merece avaliação médica."
        },
        {
          texto: "Douching (lavagem interna da vagina) ajuda na higiene íntima.",
          resposta: "mito",
          explicacao: "A vagina se limpa sozinha. Lavagens internas podem alterar a flora e aumentar o risco de infecções."
        },
        {
          texto: "O fluxo menstrual pode variar de mulher para mulher e de mês para mês.",
          resposta: "verdade",
          explicacao: "É esperada variação na cor, quantidade e duração. Mudanças bruscas e persistentes devem ser conversadas com um profissional."
        },
        {
          texto: "Não é possível engravidar durante a menstruação.",
          resposta: "mito",
          explicacao: "Embora menos comum, é possível, especialmente em ciclos curtos, pois espermatozoides podem sobreviver alguns dias."
        },
        {
          texto: "O exame ginecológico de rotina é importante mesmo sem sintomas.",
          resposta: "verdade",
          explicacao: "A prevenção é a melhor aliada: consultas e exames regulares detectam alterações antes do aparecimento de sintomas."
        }
    ];

    let indice = 0;
    let acertos = 0;
    let respondido = false;

    const contador = area.querySelector(".quiz-contador");
    const pergunta = area.querySelector(".quiz-pergunta");
    const opcoes = area.querySelector(".quiz-opcoes");
    const feedback = area.querySelector(".quiz-feedback");
    const resultado = area.querySelector(".quiz-resultado");
    const textoResultado = area.querySelector(".quiz-resultado p");
    const botaoReiniciar = area.querySelector(".reiniciar-quiz");
    const botaoProxima = document.createElement("button");

    botaoProxima.className = "reiniciar-quiz";
    botaoProxima.textContent = "Próxima pergunta →";
    botaoProxima.style.marginTop = "16px";
    botaoProxima.style.display = "none";
    opcoes.after(botaoProxima);

    function mostrarPergunta() {
        respondido = false;
        contador.textContent = "Pergunta " + (indice + 1) + " de " + perguntas.length;
        pergunta.textContent = perguntas[indice].texto;
        feedback.textContent = "";
        feedback.className = "quiz-feedback";
        botaoProxima.style.display = "none";

        opcoes.querySelectorAll("button").forEach(function (b) { b.disabled = false; });
    }

    function responder(resposta, botao) {
        if (respondido) return;
        respondido = true;

        const correta = perguntas[indice].resposta === resposta;
        if (correta) acertos++;

        opcoes.querySelectorAll("button").forEach(function (b) { b.disabled = true; });

        feedback.textContent = (correta ? "✓ " : "✗ ") + perguntas[indice].explicacao;
        feedback.className = "quiz-feedback " + (correta ? "certo" : "errado");
        botaoProxima.textContent = indice === perguntas.length - 1
            ? "Ver meu resultado →"
            : "Próxima pergunta →";
        botaoProxima.style.display = "inline-block";
    }

    function finalizar() {
        opcoes.style.display = "none";
        pergunta.style.display = "none";
        contador.style.display = "none";
        botaoProxima.style.display = "none";
        feedback.style.display = "none";
        resultado.style.display = "block";

        const titulo = resultado.querySelector("h3");
        titulo.textContent = acertos === perguntas.length
            ? "Você mandou bem! ✿"
            : "Boa! Cada resposta é um aprendizado. ✿";

        textoResultado.textContent = "Você acertou " + acertos + " de " + perguntas.length +
            " perguntas. Compartilhe o quiz com quem também merece informação confiável.";
    }

    function reiniciar() {
        indice = 0;
        acertos = 0;
        opcoes.style.display = "grid";
        pergunta.style.display = "block";
        contador.style.display = "block";
        feedback.style.display = "block";
        resultado.style.display = "none";
        mostrarPergunta();
    }

    opcoes.querySelectorAll("button").forEach(function (botao) {
        botao.addEventListener("click", function () {
            responder(botao.dataset.resposta, botao);
        });
    });

    botaoProxima.addEventListener("click", function () {
        indice++;
        if (indice < perguntas.length) mostrarPergunta();
        else finalizar();
    });

    if (botaoReiniciar) botaoReiniciar.addEventListener("click", reiniciar);

    mostrarPergunta();
});
