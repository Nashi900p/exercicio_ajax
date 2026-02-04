document.addEventListener('DOMContentLoaded', () => {
    const avatar = document.getElementById('avatar');
    const nome = document.getElementById('name');
    const username = document.getElementById('username');
    const repositorios = document.getElementById('repo');
    const seguidores = document.getElementById('seguem');
    const seguindo = document.getElementById('seguin');
    const perfil = document.getElementById('perfil');

    const USUARIO = 'Nashi900p';

    async function carregarPerfil(usuario) {
        try {
            const resposta = await fetch(`https://api.github.com/users/${usuario}`);

            if (!resposta.ok) {
                throw new Error(`Erro HTTP ${resposta.status}`);
            }

            const dados = await resposta.json();

            avatar.src = dados.avatar_url || 'https://placehold.co/180x180';
            avatar.alt = `Avatar de ${dados.login}`;

            nome.textContent = dados.name || 'Nome não informado';
            username.textContent = `@${dados.login}`;

            repositorios.textContent = dados.public_repos;
            seguidores.textContent = dados.followers;
            seguindo.textContent = dados.following;

            perfil.href = dados.html_url;
        } catch (erro) {
            console.error('Erro ao carregar perfil:', erro);

            nome.textContent = 'Erro ao carregar perfil';
            username.textContent = '';
            repositorios.textContent = '-';
            seguidores.textContent = '-';
            seguindo.textContent = '-';
            perfil.href = '#';

            alert('Não foi possível carregar os dados do GitHub.');
        }
    }

    carregarPerfil(USUARIO);
});
