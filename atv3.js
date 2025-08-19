// Obtém referências para os elementos do HTML
const subscriptionSelect = document.getElementById('subscriptionSelect');
const checkButton = document.getElementById('checkButton');
const resultParagraph = document.getElementById('result');
const catalogSection = document.getElementById('catalog');

// Adiciona um "ouvinte de evento" para o clique do botão
checkButton.addEventListener('click', () => {
    let tipe = subscriptionSelect.value;
    let message = '';

    // Lógica do Switch...Case
    switch (tipe) {
        case 'basic':
            message = 'Acesso a filmes e séries em qualidade padrão';
            catalogSection.classList.remove('premium-theme', 'gold-theme'); // Remove temas anteriores
            break;
        case 'premium':
            message = 'Acesso a filmes e séries em HD e 2 telas simultâneas';
            catalogSection.classList.remove('gold-theme');
            catalogSection.classList.add('premium-theme'); // Adiciona a classe do tema premium
            break;
        case 'gold':
            message = 'Acesso a filmes e séries em 4K, 4 telas e conteúdo exclusivo';
            catalogSection.classList.remove('premium-theme');
            catalogSection.classList.add('gold-theme'); // Adiciona a classe do tema gold
            break;
        default:
            message = 'Tipo de assinatura não reconhecido';
            catalogSection.classList.remove('premium-theme', 'gold-theme');
            break;
    }

    // Exibe a mensagem de benefício do plano
    resultParagraph.textContent = message;

    // Exibe a seção do catálogo
    catalogSection.style.display = 'block';
});