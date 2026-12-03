
import { supabase } from './supabase.js';

document.addEventListener('DOMContentLoaded', () => {

    const formulario = document.getElementById('form-cadastro');

    if (!formulario) return;

    const nome = document.getElementById('nome');
    const dataNascimento = document.getElementById('data-nascimento');
    const email = document.getElementById('email');
    const senha = document.getElementById('senha');
    const mensagem = document.getElementById('mensagem-cadastro');
    const botao = document.getElementById('botao-cadastro');

    function calcularIdade(data) {
        const nascimento = new Date(data + 'T00:00:00');
        const hoje = new Date();

        let idade = hoje.getFullYear() - nascimento.getFullYear();

        const aindaNaoFezAniversario =
            hoje.getMonth() < nascimento.getMonth() ||
            (hoje.getMonth() === nascimento.getMonth() &&
             hoje.getDate() < nascimento.getDate());

        if (aindaNaoFezAniversario) idade--;

        return idade;
    }

    function classificarFaixaEtaria(idade) {
        if (idade <= 11) return 'crianca_pre_adolescente';
        if (idade <= 17) return 'adolescente';
        return 'adulta';
    }

    formulario.addEventListener('submit', async (event) => {

        event.preventDefault();
        mensagem.textContent = '';

        if (dataNascimento.value) {
            const nascimento = new Date(dataNascimento.value + 'T00:00:00');
            const hoje = new Date();
            hoje.setHours(0, 0, 0, 0);

            if (nascimento > hoje) {
                mensagem.textContent = 'Informe uma data de nascimento válida.';
                return;
            }
        }

        botao.disabled = true;
        botao.textContent = 'Criando conta...';

        try {

            const idade = dataNascimento.value
                ? calcularIdade(dataNascimento.value)
                : null;

            const faixaEtaria = idade === null
                ? null
                : classificarFaixaEtaria(idade);

            const { data, error } = await supabase.auth.signUp({
                email: email.value.trim(),
                password: senha.value,
                options: {
                    data: {
                        nome: nome.value.trim(),
                        data_nascimento: dataNascimento.value || null,
                        idade: idade,
                        faixa_etaria: faixaEtaria
                    }
                }
            });

            if (error) throw error;

            if (data.session) {
                window.location.href = 'perfil.html';
                return;
            }

            mensagem.textContent =
                'Conta criada! Não foi possível iniciar a sessão. Verifique a configuração de confirmação de e-mail.';

        } catch (error) {

            mensagem.textContent = 'Erro ao cadastrar: ' + error.message;

        } finally {

            botao.disabled = false;
            botao.textContent = 'Criar minha conta';

        }

    });

});
