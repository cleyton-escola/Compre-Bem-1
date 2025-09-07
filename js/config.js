
// Configurações da aplicação
const CONFIG = {
    SUPABASE: {
        TABLE_NAME: 'mercadorias',
        COLUMNS: {
            NOME: 'nome_mercadoria',
            DESCRICAO: 'descricao',
            CUSTO: 'custo',
            VALOR: 'valor',
            FILIAL: 'filial'
        }
    },
    MESSAGES: {
        SUCCESS: {
            CONNECTION: 'Conectado com sucesso ao Supabase!',
            PRODUCT_SAVED: 'Produto cadastrado com sucesso!',
            PRODUCTS_LOADED: 'Produtos carregados com sucesso!',
            PRODUCT_DELETED: 'Produto excluído com sucesso!'
        },
        ERROR: {
            CONNECTION: 'Ops! Algo deu errado na conexão. Verifique os dados.',
            NO_CONNECTION: 'Primeiro, conecte ao Supabase!',
            SAVE_PRODUCT: 'Erro ao cadastrar produto: ',
            LOAD_PRODUCTS: 'Erro ao carregar produtos: ',
            DELETE_PRODUCT: 'Erro ao excluir produto: '
        }
    }
};

// Exportar configurações para uso global
window.CONFIG = CONFIG;
