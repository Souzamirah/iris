/* ==========================================================
   ÍRIS — Calendário informativo do ciclo menstrual
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const grid = document.getElementById("calendario-grid");
    if (!grid) return;

    const tituloMes = document.getElementById("mes-atual");
    const botaoAnterior = document.getElementById("mes-anterior");
    const botaoProximo = document.getElementById("mes-proximo");
    const dataInicio = document.getElementById("data-ultima-menstruacao");
    const duracaoCiclo = document.getElementById("duracao-ciclo");
    const duracaoMenstruacao = document.getElementById("duracao-menstruacao");
    const botaoCalcular = document.getElementById("calcular-ciclo");
    const faseAtual = document.getElementById("fase-atual");
    const diaCiclo = document.getElementById("dia-ciclo");
    const proximaMenstruacao = document.getElementById("proxima-menstruacao");
    const selecionadoTexto = document.getElementById("dia-selecionado");

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    let mesExibido = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    let inicio = null;
    let dadosDefinidos = false;
    let ciclo = 28;
    let menstruacao = 5;
    let diaSelecionado = null;

    const nomesMeses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
                        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
    const nomesSemanas = ["D", "S", "T", "Q", "Q", "S", "S"];

    function formatarData(data) {
        return String(data.getDate()).padStart(2, "0") + "/" +
               String(data.getMonth() + 1).padStart(2, "0") + "/" +
               data.getFullYear();
    }

    function paraInput(data) {
        return data.getFullYear() + "-" +
               String(data.getMonth() + 1).padStart(2, "0") + "-" +
               String(data.getDate()).padStart(2, "0");
    }

    function diferencaDias(a, b) {
        return Math.round((b - a) / 86400000);
    }

    // Referência: janela fértil = 5 dias antes da ovulação + o dia da ovulação
    // (ACOG/ASRM). A fase lútea é relativamente fixa (~14 dias), então a
    // ovulação estimada fica 14 dias antes da próxima menstruação.
    function faseDoDia(data) {
        if (!dadosDefinidos) {
            return { nome: "Informe sua data", classe: "", dia: null };
        }

        const dia = ((diferencaDias(inicio, data) % ciclo) + ciclo) % ciclo; // 0 = dia 1
        const ovulacao = ciclo - 15; // índice 0-based -> dia 14 num ciclo de 28 dias

        if (dia < menstruacao) {
            return { nome: "Menstruação", classe: "menstruacao", dia: dia + 1 };
        }
        if (dia === ovulacao) {
            return { nome: "Ovulação", classe: "ovulacao", dia: dia + 1 };
        }
        if (dia >= ovulacao - 5 && dia < ovulacao) {
            return { nome: "Janela fértil", classe: "fertil", dia: dia + 1 };
        }
        if (dia > ovulacao) {
            return { nome: "Fase lútea", classe: "lutea", dia: dia + 1 };
        }
        return { nome: "Fase folicular", classe: "folicular", dia: dia + 1 };
    }

    function atualizarPainel() {
        if (!dadosDefinidos) {
            faseAtual.textContent = "—";
            diaCiclo.textContent = "Informe o 1º dia da última menstruação";
            proximaMenstruacao.textContent = "—";
            return;
        }

        const faseHoje = faseDoDia(hoje);
        faseAtual.textContent = faseHoje.nome;
        diaCiclo.textContent = "Dia " + faseHoje.dia + " do ciclo";

        const ciclosDecorridos = Math.floor(diferencaDias(inicio, hoje) / ciclo) + 1;
        const prox = new Date(inicio);
        prox.setDate(prox.getDate() + ciclosDecorridos * ciclo);
        proximaMenstruacao.textContent = formatarData(prox);
    }

    function renderizar() {
        tituloMes.textContent = nomesMeses[mesExibido.getMonth()] + " " + mesExibido.getFullYear();
        grid.innerHTML = "";

        const primeiroDia = new Date(mesExibido.getFullYear(), mesExibido.getMonth(), 1);
        const diasNoMes = new Date(mesExibido.getFullYear(), mesExibido.getMonth() + 1, 0).getDate();

        for (let i = 0; i < primeiroDia.getDay(); i++) {
            const vazio = document.createElement("button");
            vazio.className = "vazio";
            vazio.tabIndex = -1;
            grid.appendChild(vazio);
        }

        for (let d = 1; d <= diasNoMes; d++) {
            const data = new Date(mesExibido.getFullYear(), mesExibido.getMonth(), d);
            const fase = faseDoDia(data);
            const botao = document.createElement("button");

            botao.textContent = d;
            botao.className = fase.classe;
            botao.type = "button";
            botao.title = dadosDefinidos
                ? fase.nome + " — dia " + fase.dia
                : "Informe sua data para ver a fase estimada";

            if (data.getTime() === hoje.getTime()) botao.classList.add("hoje");
            if (diaSelecionado && data.getTime() === diaSelecionado.getTime()) botao.classList.add("selecionado");

            botao.addEventListener("click", function () {
                diaSelecionado = data;
                selecionadoTexto.textContent = dadosDefinidos
                    ? formatarData(data) + " · " + fase.nome + " · dia " + fase.dia + " do ciclo"
                    : formatarData(data) + " · informe sua data para ver a fase estimada";
                renderizar();
            });

            grid.appendChild(botao);
        }
    }

    function calcular() {
        const valor = dataInicio.value;
        if (!valor) {
            window.alert("Informe a data do primeiro dia da última menstruação.");
            return;
        }

        const partes = valor.split("-").map(Number);
        const novaInicio = new Date(partes[0], partes[1] - 1, partes[2]);

        if (novaInicio > hoje) {
            window.alert("A data do primeiro dia da menstruação não pode ser futura.");
            return;
        }

        inicio = novaInicio;
        ciclo = Math.min(60, Math.max(20, Number(duracaoCiclo.value) || 28));
        menstruacao = Math.min(10, Math.max(2, Number(duracaoMenstruacao.value) || 5));
        dadosDefinidos = true;

        // Mantém o mês atual em vista, em vez de voltar ao mês da última menstruação.
        mesExibido = new Date(hoje.getFullYear(), hoje.getMonth(), 1);

        atualizarPainel();
        renderizar();
    }

    document.querySelectorAll(".weekdays span").forEach(function (span, i) {
        span.textContent = nomesSemanas[i];
    });

    dataInicio.max = paraInput(hoje);

    botaoAnterior.addEventListener("click", function () {
        mesExibido.setMonth(mesExibido.getMonth() - 1);
        renderizar();
    });

    botaoProximo.addEventListener("click", function () {
        mesExibido.setMonth(mesExibido.getMonth() + 1);
        renderizar();
    });

    botaoCalcular.addEventListener("click", calcular);

    atualizarPainel();
    selecionadoTexto.textContent = "Informe a data do primeiro dia da última menstruação para ver as fases estimadas.";
    renderizar();
});
