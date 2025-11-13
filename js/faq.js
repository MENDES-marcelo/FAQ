document.addEventListener('DOMContentLoaded', () => {
    // 1. Defina o caminho correto para seu arquivo JSON
    // Se o JSON estiver na pasta '/data', o caminho é este:
    const jsonPath = './data/faq.json'; 
    const faqContainer = document.getElementById('faq-container');

    fetch(jsonPath)
        .then(response => {
            if (!response.ok) {
                // Se der erro (ex: 404), informa o usuário
                throw new Error('Erro ao carregar o arquivo JSON: ' + response.statusText);
            }
            return response.json();
        })
        .then(faqs => {
            faqs.forEach(item => {
                const details = document.createElement('details');
                details.classList.add('faq-item'); 

                const summary = document.createElement('summary');
                summary.textContent = item.pergunta;

                const answer = document.createElement('div');
                answer.classList.add('faq-resposta');
                // Usando innerHTML para permitir o **negrito** que você usou na resposta do AVA
                answer.innerHTML = `<p>${item.resposta}</p>`; 

                details.appendChild(summary);
                details.appendChild(answer);
                faqContainer.appendChild(details);
            });
        })
        .catch(error => {
            console.error('Falha ao processar o FAQ:', error);
            faqContainer.innerHTML = '<p style="color: red; text-align: center;">Não foi possível carregar as perguntas frequentes no momento. Verifique se o arquivo "faq.json" está na pasta "/data".</p>';
        });
});