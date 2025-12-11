/**
 * APP.JS - Lógica da aplicação
 * Gerencia interações com botões, chamadas ao serviço e exibição de dados
 */

const app = {
    // Array para armazenar os logs
    logs: [],

    /**
     * Arrow function para adicionar logs
     * Encapsula a lógica de logging com timestamp
     */
    adicionarLog: (mensagem, tipo = 'info') => {
        const timestamp = new Date().toLocaleTimeString('pt-BR');
        const logMensagem = `[${timestamp}] ${mensagem}`;
        app.logs.push({ mensagem: logMensagem, tipo });
        app.exibirLogs();
    },

    /**
     * Exibe todos os logs na tela
     */
    exibirLogs: () => {
        const logArea = document.getElementById('logArea');
        
        if (app.logs.length === 0) {
            logArea.innerHTML = '<p>Nenhum log ainda...</p>';
            return;
        }

        logArea.innerHTML = app.logs
            .map(log => `<div class="log-item ${log.tipo}">${log.mensagem}</div>`)
            .join('');
        
        // Auto-scroll para o final
        logArea.scrollTop = logArea.scrollHeight;
    },

    /**
     * Limpa todos os logs
     */
    limparLogs: () => {
        app.logs = [];
        app.exibirLogs();
        app.adicionarLog('Logs limpos com sucesso', 'info');
    },

    /**
     * Carrega a lista de itens fictícios
     * Função assíncrona com tratamento de erros
     */
    carregarDados: async () => {
        const displayArea = document.getElementById('displayArea');
        
        try {
            app.adicionarLog('Iniciando carregamento de dados...', 'info');
            displayArea.innerHTML = '<p>⏳ Carregando dados... (aguarde 2 segundos)</p>';

            // Chamada assíncrona ao serviço
            const dados = await service.carregarListaItens();

            // Exibir os dados
            displayArea.innerHTML = '<h4>Lista de Itens Carregada:</h4>' +
                '<table style="width:100%; border-collapse:collapse;">' +
                '<tr style="background-color:#007bff; color:white;">' +
                '<th style="border:1px solid #ddd; padding:8px;">ID</th>' +
                '<th style="border:1px solid #ddd; padding:8px;">Nome</th>' +
                '<th style="border:1px solid #ddd; padding:8px;">Categoria</th>' +
                '<th style="border:1px solid #ddd; padding:8px;">Preço</th>' +
                '</tr>' +
                dados.map(item => 
                    `<tr style="background-color:#f0f0f0;">
                        <td style="border:1px solid #ddd; padding:8px;">${item.id}</td>
                        <td style="border:1px solid #ddd; padding:8px;">${item.nome}</td>
                        <td style="border:1px solid #ddd; padding:8px;">${item.categoria}</td>
                        <td style="border:1px solid #ddd; padding:8px;">R$ ${item.preco}</td>
                    </tr>`
                ).join('') +
                '</table>';

            app.adicionarLog(`✓ Sucesso! ${dados.length} itens carregados`, 'success');

        } catch (erro) {
            displayArea.innerHTML = `<p style="color:red;">❌ Erro ao carregar dados: ${erro.message}</p>`;
            app.adicionarLog(`✗ Erro ao carregar dados: ${erro.message}`, 'error');
        }
    },

    /**
     * Pesquisa um item pelo ID
     * Demonstra encadeiamento lógico: validação → busca → exibição
     */
    pesquisarPorId: async () => {
        const searchInput = document.getElementById('searchId');
        const displayArea = document.getElementById('displayArea');
        const id = searchInput.value.trim();

        try {
            if (!id) {
                throw new Error('Por favor, digite um ID válido');
            }

            app.adicionarLog(`Iniciando pesquisa por ID: ${id}`, 'info');
            displayArea.innerHTML = '<p>⏳ Validando e buscando item... (aguarde)</p>';

            // Encadeiamento lógico: primeiro valida, depois busca
            const idValido = await service.validarId(id);
            
            if (!idValido) {
                throw new Error(`ID ${id} inválido. Use IDs de 1 a 5`);
            }

            app.adicionarLog(`Validação OK para ID ${id}`, 'info');

            // Segunda ação dependente da primeira
            const item = await service.buscarPorId(id);

            // Exibir resultado
            displayArea.innerHTML = `
                <h4>Item Encontrado:</h4>
                <div style="background-color:#e8f5e9; padding:15px; border-radius:4px;">
                    <p><strong>ID:</strong> ${item.id}</p>
                    <p><strong>Nome:</strong> ${item.nome}</p>
                    <p><strong>Categoria:</strong> ${item.categoria}</p>
                    <p><strong>Preço:</strong> R$ ${item.preco}</p>
                </div>
            `;

            app.adicionarLog(`✓ Item encontrado: ${item.nome}`, 'success');
            searchInput.value = '';

        } catch (erro) {
            displayArea.innerHTML = `<p style="color:red;">❌ Erro na pesquisa: ${erro.message}</p>`;
            app.adicionarLog(`✗ Erro na pesquisa: ${erro.message}`, 'error');
        }
    }
};
