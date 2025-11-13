document.addEventListener('DOMContentLoaded', () => {
    // 1. Elementos HTML Principais
    const btnBachareladoNova = document.getElementById('btn-bacharelado-nova');
    const btnTecnologoNova = document.getElementById('btn-tecnologo-nova');
    const btnPraticasNova = document.getElementById('btn-praticas-nova');
    const btnAntiga = document.getElementById('btn-antiga'); 

    const blocoInput = document.getElementById('bloco-input');
    const regraVigente = document.getElementById('regra-vigente');
    const btnCalcular = document.getElementById('btn-calcular');
    const resultadoDiv = document.getElementById('resultado'); 

    // 2. Elementos de Input (Incluindo PIM e Exame)
    const notaProvaInput = document.getElementById('nota-prova');
    const notaAVAInput = document.getElementById('nota-ava');
    const notaPIMInput = document.getElementById('nota-pim');
    const notaRelatorioInput = document.getElementById('nota-relatorio');

    // 3. Elementos do EXAME 
    const blocoExame = document.getElementById('bloco-exame');
    const notaExameInput = document.getElementById('nota-exame');
    const btnCalcularExame = document.getElementById('btn-calcular-exame');
    const mediaParaExameP = document.getElementById('media-para-exame');

    // 4. Elementos do Modal
    const modal = document.getElementById('modal-resultado');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalStatus = document.getElementById('modal-status');
    const modalDetalhes = document.getElementById('modal-detalhes');
    const fecharBtn = document.querySelector('.fechar-modal');

    // Variáveis de Estado
    let tipoCalculo = null; 
    let mediaFinalGlobal = 0; // Armazena a média inicial para o cálculo do exame

    // Funções de Utilidade
    const esconderTodosInputs = () => {
        [notaProvaInput, notaAVAInput, notaPIMInput, notaRelatorioInput].forEach(el => el.style.display = 'none');
        blocoExame.style.display = 'none'; // Sempre esconde o bloco exame ao mudar o tipo
    };

    const fecharModal = (event) => {
        if (event.target == modal || event.target == fecharBtn) {
            modal.style.display = 'none';
        }
    };

    // Listeners do Modal
    fecharBtn.onclick = () => modal.style.display = 'none';
    window.onclick = fecharModal;


    // 5. Função de Seleção da Regra (Tipos 0, 1, 2, 3)
    function selecionarRegra(tipo) {
        tipoCalculo = tipo;
        blocoInput.style.display = 'block'; 
        resultadoDiv.style.display = 'none';
        esconderTodosInputs();

        let textoRegra = '';

        if (tipo === 0) { // Bacharelado/Nova: (9P + 1A) / 10
            textoRegra = "Regra: **Bacharelado (90/10) - Nova**. Média mínima: 7,0 (corte 6.7).";
            notaProvaInput.style.display = 'inline-block'; notaProvaInput.placeholder = "Nota da Prova (Peso 9)";
            notaAVAInput.style.display = 'inline-block'; notaAVAInput.placeholder = "Nota AVA (Peso 1)";
            
        } else if (tipo === 1) { // Tecnólogo/Nova: (7P + 2M + 1A) / 10
            textoRegra = "Regra: **Tecnólogo (70/20/10) - Nova**. Média mínima: 7,0 (corte 6.7).";
            notaProvaInput.style.display = 'inline-block'; notaProvaInput.placeholder = "Nota da Prova (Peso 7)";
            notaPIMInput.style.display = 'inline-block'; notaPIMInput.placeholder = "Nota PIM (Peso 2)";
            notaAVAInput.style.display = 'inline-block'; notaAVAInput.placeholder = "Nota AVA (Peso 1)";
            
        } else if (tipo === 2) { // Práticas/Nova: (7P + 3R) / 10
            textoRegra = "Regra: **Práticas (70/30) - Nova**. Média mínima: 7,0 (corte 6.7).";
            notaProvaInput.style.display = 'inline-block'; notaProvaInput.placeholder = "Nota da Prova (Peso 7)";
            notaRelatorioInput.style.display = 'inline-block'; notaRelatorioInput.placeholder = "Nota Relatório (Peso 3)";
            
        } else if (tipo === 3) { // Antiga (6.0)
            textoRegra = "Regra: **Qualquer Curso - Antiga**. Média mínima: 6,0. (Será usado o cálculo 90/10 como exemplo de input)";
            notaProvaInput.style.display = 'inline-block'; notaProvaInput.placeholder = "Nota da Prova (Peso 9)";
            notaAVAInput.style.display = 'inline-block'; notaAVAInput.placeholder = "Nota AVA (Peso 1)";
        }

        regraVigente.innerHTML = textoRegra;
    }

    // 6. Listeners para os botões de seleção
    btnBachareladoNova.addEventListener('click', () => selecionarRegra(0));
    btnTecnologoNova.addEventListener('click', () => selecionarRegra(1));
    btnPraticasNova.addEventListener('click', () => selecionarRegra(2));
    btnAntiga.addEventListener('click', () => selecionarRegra(3));

    // 7. Listener para o botão de Cálculo Regular
    btnCalcular.addEventListener('click', () => {
        if (tipoCalculo === null) {
            alert('Selecione um tipo de cálculo primeiro.');
            return;
        }

        const notaP = parseFloat(notaProvaInput.value || 0);
        let notaA = 0, notaM = 0, notaR = 0;

        // Atribuição e validação de notas exibidas
        const notasParaValidar = [];
        if (notaProvaInput.style.display !== 'none') notasParaValidar.push(notaP);
        if (notaAVAInput.style.display !== 'none') notaA = parseFloat(notaAVAInput.value || 0); notasParaValidar.push(notaA);
        if (notaPIMInput.style.display !== 'none') notaM = parseFloat(notaPIMInput.value || 0); notasParaValidar.push(notaM);
        if (notaRelatorioInput.style.display !== 'none') notaR = parseFloat(notaRelatorioInput.value || 0); notasParaValidar.push(notaR);

        if (notasParaValidar.some(n => isNaN(n) || n < 0 || n > 10)) {
            alert('ERRO: Insira todas as notas solicitadas, válidas (0-10).');
            return;
        }

        let mediaFinal = 0;
        let mediaMinimaAprovacao = 0;

        // CÁLCULO DA MÉDIA
        if (tipoCalculo === 0 || tipoCalculo === 3) { 
            mediaFinal = ((9 * notaP) + (1 * notaA)) / 10;
        } else if (tipoCalculo === 1) { 
            mediaFinal = ((7 * notaP) + (2 * notaM) + (1 * notaA)) / 10;
        } else if (tipoCalculo === 2) { 
            mediaFinal = ((7 * notaP) + (3 * notaR)) / 10;
        }
        
        // Armazena a média inicial globalmente
        mediaFinalGlobal = mediaFinal;

        // APLICAÇÃO DA REGRA DE APROVAÇÃO
        if (tipoCalculo === 3) { 
            mediaMinimaAprovacao = 6.0;
        } else { 
            mediaMinimaAprovacao = 6.7;
        }

        const aprovado = mediaFinalGlobal >= mediaMinimaAprovacao;
        
        // Resetar o bloco do exame
        blocoExame.style.display = 'none';
        notaExameInput.value = '';

        // Exibição e Fluxo do Exame
        if (!aprovado) {
            // Reprovado na Média Regular: Oferece Exame
            modalTitulo.innerHTML = '⚠️ ATENÇÃO! ⚠️';
            modalStatus.className = 'status-reprovado';
            modalStatus.textContent = 'REPROVADO NA MÉDIA REGULAR.';
            modalDetalhes.innerHTML = `
                <p>Sua Média Inicial Calculada é: <strong>${mediaFinalGlobal.toFixed(2)}</strong></p>
                <p>Média mínima para aprovação: <strong>${mediaMinimaAprovacao.toFixed(2).replace('.', ',')}</strong>.</p>
                <p style="margin-top: 15px;">Para calcular a média final com o Exame, feche esta caixa e use o bloco abaixo.</p>
            `;

            // Exibir o bloco de cálculo do exame
            mediaParaExameP.innerHTML = `Sua média inicial para o exame é: <strong>${mediaFinalGlobal.toFixed(2)}</strong>`;
            blocoExame.style.display = 'flex'; // Usar flex ou block, dependendo do seu CSS
        } else {
            // Aprovado
            modalTitulo.innerHTML = '🎉 PARABÉNS! 🎉';
            modalStatus.className = 'status-aprovado';
            modalStatus.textContent = 'APROVADO!';
            modalDetalhes.innerHTML = `
                <p>Sua Média Final Calculada é: <strong>${mediaFinalGlobal.toFixed(2)}</strong></p>
                <p>Média mínima para aprovação: <strong>${mediaMinimaAprovacao.toFixed(2).replace('.', ',')}</strong>.</p>
            `;
        }

        // Exibe o modal
        modal.style.display = 'block';
    });


    // 8. NOVO LISTENER PARA O CÁLCULO DO EXAME
    btnCalcularExame.addEventListener('click', () => {
        const notaExame = parseFloat(notaExameInput.value);

        // Validação
        if (isNaN(notaExame) || notaExame < 0 || notaExame > 10) {
            alert('Por favor, insira uma Nota de Exame válida (entre 0 e 10).');
            return;
        }
        
        // Verifica se a média inicial foi calculada
        if (mediaFinalGlobal === 0) {
            alert('Erro: Calcule a média regular primeiro, selecionando o tipo de curso e notas.');
            return;
        }

        // Cálculo do Exame: (Média + Exame) / 2
        const mediaExame = (mediaFinalGlobal + notaExame) / 2;
        const aprovadoExame = mediaExame >= 4.75;

        // Exibição do resultado do Exame no Modal
        
        const statusTexto = aprovadoExame ? 'APROVADO APÓS EXAME!' : 'REPROVADO (DP).';
        const statusClass = aprovadoExame ? 'status-aprovado' : 'status-reprovado';

        modalTitulo.innerHTML = aprovadoExame ? '✅ PARABÉNS! ✅' : '😔 QUE PENA... 😔';
        modalStatus.className = statusClass;
        modalStatus.textContent = statusTexto;

        modalDetalhes.innerHTML = `
            <p>Média Inicial: <strong>${mediaFinalGlobal.toFixed(2)}</strong></p>
            <p>Nota do Exame: <strong>${notaExame.toFixed(2)}</strong></p>
            <hr style="border-top: 1px solid #eee; margin: 10px 0;">
            <p style="font-size: 1.1em;">Média Final (AF): <strong>${mediaExame.toFixed(2)}</strong></p>
            <p>Média mínima para aprovação no Exame: <strong>4,75</strong>.</p>
        `;

        // Exibe o modal
        modal.style.display = 'block';

        // Esconde o bloco de cálculo do exame após o resultado final
        blocoExame.style.display = 'none';
    });
});