// Seleção dos elementos do DOM
const btnTheme = document.getElementById('btn-theme');
const btnIncrease = document.getElementById('btn-increase');
const btnDecrease = document.getElementById('btn-decrease');
const body = document.body;

// Controle do Tema (Claro / Escuro)
btnTheme.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
    } else {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    }
});

// Controle do Tamanho da Fonte
let currentFontSize = 16; // Tamanho base inicial em pixels

btnIncrease.addEventListener('click', () => {
    if (currentFontSize < 26) { // Limite máximo para não quebrar o layout
        currentFontSize += 2;
        document.documentElement.style.setProperty('--base-font-size', currentFontSize + 'px');
    }
});

btnDecrease.addEventListener('click', () => {
    if (currentFontSize > 12) { // Limite mínimo de leitura
        currentFontSize -= 2;
        document.documentElement.style.setProperty('--base-font-size', currentFontSize + 'px');
    }
});