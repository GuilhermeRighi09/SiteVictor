// 1. Configuração das Fotos (Adicione quantas quiser aqui)
const fotos = [
    { url: 'fotos/f1.jpg', legenda: 'Nosso passeio inesquecível' },
    { url: 'fotos/f2.jpg', legenda: 'Alegria de todos os dias' },
    { url: 'fotos/f3.jpg', legenda: 'Sua força me inspira' },
    { url: 'fotos/f4.jpg', legenda: 'O melhor abraço do mundo' },
    { url: 'fotos/f5.jpg', legenda: 'Sorriso que ilumina tudo' },
];

const grid = document.getElementById('album');
const modal = document.getElementById('modal');
const imgAmpliada = document.getElementById('img-ampliada');
const captionText = document.getElementById('caption');

// 2. Renderizar fotos no álbum
fotos.forEach((foto, index) => {
    const div = document.createElement('div');
    div.className = 'foto-item';
    div.innerHTML = `<img src="${foto.url}" alt="Memória" onclick="abrirModal('${foto.url}', '${foto.legenda}')">`;
    grid.appendChild(div);
});

// 3. Lógica da Ampliação
function abrirModal(src, legenda) {
    modal.style.display = "block";
    imgAmpliada.src = src;
    captionText.innerHTML = legenda;
}

function fecharModal() {
    modal.style.display = "none";
}

// 4. Lógica da Música
const musica = new Audio('som.mp3'); 
musica.loop = true;
const btnMusica = document.getElementById('music-btn');

btnMusica.addEventListener('click', () => {
    if (musica.paused) {
        musica.play();
        btnMusica.style.background = '#ffb7c5';
        document.getElementById('music-icon').textContent = '⏸️';
    } else {
        musica.pause();
        btnMusica.style.background = '#d81b60';
        document.getElementById('music-icon').textContent = '🎵';
    }
});

// Efeito de fade ao rolar
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
});

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));