
import { supabase } from './supabase.js';

document.addEventListener('DOMContentLoaded', () => {

    const formulario = document.getElementById('form-cadastro');

    if (!formulario) return;

    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const senha = document.getElementById('senha');
    const confirmarSenha = document.getElementById('confirmar-senha');
    const mensagem = document.getElementById('mensagem-cadastro');
    const botao = document.getElementById('botao-cadastro');

    formulario.addEventListener('submit', async (event) => {

        event.preventDefault();

        mensagem.textContent = '';
        
        if (senha.value !== confirmarSenha.value) {
            mensagem.textContent = 'As senhas não são iguais.';
            return;
        }

        botao.disabled = true;
        botao.textContent = 'Criando conta...';

        try {

            const { data, error } = await supabase.auth.signUp({
                email: email.value.trim(),
                password: senha.value,
                options: {
                    data: {
                        nome: nome.value.trim()
                    }
                }
            });

            if (error) {
                throw error;
            }

            mensagem.textContent = 
                'Cadastro realizado! Verifique seu e-mail, se a confirmação estiver habilitada.';

            formulario.reset();

        } catch (error) {

            mensagem.textContent = 'Erro ao cadastrar: ' + error.message;

        } finally {

            botao.disabled = false;
            botao.textContent = 'Criar conta';

        }

    });

});
