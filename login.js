
import { supabase } from './supabase.js';

document.addEventListener('DOMContentLoaded', () => {

    const formulario = document.getElementById('form-login');

    if (!formulario) return;

    const email = document.getElementById('email');
    const senha = document.getElementById('senha');
    const mensagem = document.getElementById('mensagem-login');
    const botao = document.getElementById('botao-login');

    formulario.addEventListener('submit', async (event) => {

        event.preventDefault();

        mensagem.textContent = '';

        botao.disabled = true;
        botao.textContent = 'Entrando...';

        try {

            const { data, error } = await supabase.auth.signInWithPassword({
                email: email.value.trim(),
                password: senha.value
            });

            if (error) {
                throw error;
            }

            mensagem.textContent = 'Login realizado com sucesso!';
            window.location.href = 'perfil.html';
            // Por enquanto, apenas confirmamos o login.
            // Depois criaremos a área da usuária.

        } catch (error) {

            mensagem.textContent = 'Erro ao entrar: ' + error.message;

        } finally {

            botao.disabled = false;
            botao.textContent = 'Entrar';

        }

    });

});
