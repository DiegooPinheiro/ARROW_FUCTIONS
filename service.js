/**
 * SERVICE.JS - Serviço de API simulada
 * Contém funções assíncronas que simulam chamadas a APIs externas
 */

const service = {
    /**
     * Simula uma lista de itens fictícios
     * Retorna uma Promise após simular atraso de rede (2 segundos)
     */
    async carregarListaItens() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const itens = [
                    { id: 1, nome: "Notebook Dell", categoria: "Eletrônicos", preco: 3500 },
                    { id: 2, nome: "Mouse Logitech", categoria: "Acessórios", preco: 150 },
                    { id: 3, nome: "Teclado Mecânico", categoria: "Acessórios", preco: 450 },
                    { id: 4, nome: "Monitor LG", categoria: "Eletrônicos", preco: 1200 },
                    { id: 5, nome: "Webcam HD", categoria: "Acessórios", preco: 280 }
                ];
                resolve(itens);
            }, 2000); // Simula atraso de 2 segundos
        });
    },

    /**
     * Busca um item específico pelo ID
     * Simula atraso de rede (1 segundo)
     */
    async buscarPorId(id) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const itens = [
                    { id: 1, nome: "Notebook Dell", categoria: "Eletrônicos", preco: 3500 },
                    { id: 2, nome: "Mouse Logitech", categoria: "Acessórios", preco: 150 },
                    { id: 3, nome: "Teclado Mecânico", categoria: "Acessórios", preco: 450 },
                    { id: 4, nome: "Monitor LG", categoria: "Eletrônicos", preco: 1200 },
                    { id: 5, nome: "Webcam HD", categoria: "Acessórios", preco: 280 }
                ];
                
                const item = itens.find(i => i.id == id);
                
                if (item) {
                    resolve(item);
                } else {
                    reject(new Error(`Item com ID ${id} não encontrado`));
                }
            }, 1000); // Simula atraso de 1 segundo
        });
    },

    /**
     * Simula validação de dados
     * Retorna true se o ID é válido (1-5)
     */
    async validarId(id) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const valido = id >= 1 && id <= 5;
                resolve(valido);
            }, 500);
        });
    }
};
