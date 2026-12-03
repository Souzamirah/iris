
const campoLocalizacao = document.getElementById('localizacao');
const buscarLocal = document.getElementById('buscar-local');
const usarLocalizacao = document.getElementById('usar-localizacao');
const mensagem = document.getElementById('mensagem-localizacao');

buscarLocal.addEventListener('click', () => {
    const local = campoLocalizacao.value.trim();

    if (!local) {
        mensagem.textContent = 'Digite sua cidade ou bairro para continuar.';
        return;
    }

    const destino = encodeURIComponent('serviços de saúde em ' + local);

    window.open(
        `https://www.google.com/maps/search/${destino}`,
        '_blank'
    );
});

usarLocalizacao.addEventListener('click', () => {
    if (!navigator.geolocation) {
        mensagem.textContent = 'Seu navegador não permite acessar a localização.';
        return;
    }

    mensagem.textContent = 'Obtendo sua localização...';

    navigator.geolocation.getCurrentPosition(
        (posicao) => {
            const latitude = posicao.coords.latitude;
            const longitude = posicao.coords.longitude;

            window.open(
                `https://www.google.com/maps/search/hospitais/@${latitude},${longitude},14z`,
                '_blank'
            );

            mensagem.textContent = 'Localização encontrada!';
        },
        () => {
            mensagem.textContent =
                'Não foi possível acessar sua localização. Digite sua cidade ou bairro.';
        }
    );
});
