
import { supabase } from './supabase.js';

document.addEventListener('DOMContentLoaded', async () => {

    const saudacao = document.getElementById('saudacao-usuario');
    const nomePerfil = document.getElementById('nome-perfil');
    const emailUsuario = document.getElementById('email-usuario');
    const idadePerfil = document.getElementById('idade-perfil');
    const faixaEtariaPerfil = document.getElementById('faixa-etaria-perfil');
    const cardAdolescente = document.getElementById('card-adolescente');
    const botaoSair = document.getElementById('botao-sair');
    const mensagem = document.getElementById('mensagem-perfil');

    const { data, error } = await supabase.auth.getSession();

    if (error || !data.session) {
        window.location.href = 'login.html';
        return;
    }

    const usuario = data.session.user;
    const dados = usuario.user_metadata || {};

    const nome = dados.nome || 'Usuária';
    const dataNascimento = dados.data_nascimento;

    saudacao.textContent = `Olá, ${nome}! 🌷`;
    nomePerfil.textContent = nome;
    emailUsuario.textContent = usuario.email || '';

    function calcularIdade(data) {
        if (!data) return null;

        const partes = data.split('-').map(Number);

        if (partes.length !== 3 || partes.some(Number.isNaN)) {
            return null;
        }

        const [ano, mes, dia] = partes;
        const nascimento = new Date(ano, mes - 1, dia);
        const hoje = new Date();

        if (
            nascimento.getFullYear() !== ano ||
            nascimento.getMonth() !== mes - 1 ||
            nascimento.getDate() !== dia ||
            nascimento > hoje
        ) {
            return null;
        }

        let idade = hoje.getFullYear() - ano;

        if (
            hoje.getMonth() < mes - 1 ||
            (hoje.getMonth() === mes - 1 && hoje.getDate() < dia)
        ) {
            idade--;
        }

        return idade;
    }

    const idade = calcularIdade(dataNascimento);

    if (idade === null) {
        idadePerfil.textContent = 'Não informada';
        faixaEtariaPerfil.textContent = 'Não identificada';
    } else {
        idadePerfil.textContent = `${idade} anos`;

        if (idade <= 11) {
            faixaEtariaPerfil.textContent = 'Criança/pré-adolescente';
        } else if (idade <= 17) {
            faixaEtariaPerfil.textContent = 'Adolescente';
            cardAdolescente.hidden = false;
        } else {
            faixaEtariaPerfil.textContent = 'Adulta';
        }
    }

    botaoSair.addEventListener('click', async () => {

        botaoSair.disabled = true;
        mensagem.textContent = 'Saindo da conta...';

        const { error } = await supabase.auth.signOut();

        if (error) {
            mensagem.textContent = 'Erro ao sair: ' + error.message;
            botaoSair.disabled = false;
            return;
        }

        window.location.href = 'login.html';

    });

});
