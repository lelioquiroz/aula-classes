const elemento = {
    body: document.querySelector('body'),
    h1: document.querySelector('h1'),
    button: document.querySelector('button')
};

elemento.button.addEventListener('click', () => {
    const isDarkMode = elemento.body.classList.contains('dark-mode');

    if (isDarkMode) {
        elemento.body.classList.remove('dark-mode');
        elemento.h1.textContent = 'Modo Escuro desativado';
        elemento.button.textContent = 'Ativar modo escuro';
    } else {
        elemento.body.classList.add('dark-mode');
        elemento.h1.textContent = 'Modo Escuro ativado';
        elemento.button.textContent = 'Desativar modo escuro';
    }
});
