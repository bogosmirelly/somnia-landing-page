async function carregarInstagram() {
    const container = document.getElementById('insta-feed-container');
    if (!container) {
        console.error("ERRO: Container 'insta-feed-container' não encontrado no HTML.");
        return;
    }
    try {
        console.log("Buscando dados da API local...");
        const resposta = await fetch('./insta-data.json');
        if (!resposta.ok) {
            throw new Error(`Erro na requisição: ${resposta.status}`);
        }
        const dados = await resposta.json();
        console.log("Dados carregados com sucesso:", dados);
        container.innerHTML = dados.map(post => {
            const elementoMidia = post.tipo === 'video'
                ? `<video src="${post.url_media}" autoplay muted loop playsinline class="insta-media"></video>`
                : `<img src="${post.url_media}" class="insta-media" alt="Post Somnia">`;
            return `
                <article class="insta-card">
                    ${elementoMidia}
                    <div class="insta-overlay">
                        <span>Ritual Somnia</span>
                    </div>
                </article>
            `;
        }).join('');
    } catch (erro) {
        console.error("Falha ao renderizar o feed:", erro.message);
        container.innerHTML = `
            <div class="insta-error">
                <p>Não foi possível carregar o feed no momento.</p>
                <small>@somnia</small>
            </div>
        `;
    }
}
document.addEventListener('DOMContentLoaded', carregarInstagram);