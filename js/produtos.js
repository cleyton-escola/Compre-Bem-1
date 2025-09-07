
// Módulo para gerenciar produtos
class ProdutoManager {
    constructor() {
        this.produtos = [];
    }

    // Salvar produto no Supabase
    async salvarProduto(dadosProduto) {
        try {
            const supabase = window.supabaseManager.getClient();
            
            const { data, error } = await supabase
                .from(CONFIG.SUPABASE.TABLE_NAME)
                .insert([{
                    [CONFIG.SUPABASE.COLUMNS.NOME]: dadosProduto.nome,
                    [CONFIG.SUPABASE.COLUMNS.DESCRICAO]: dadosProduto.descricao,
                    [CONFIG.SUPABASE.COLUMNS.VALOR]: dadosProduto.valor
                }]);

            if (error) {
                throw error;
            }

            // Adicionar à lista local
            this.produtos.push(dadosProduto);
            
            return { success: true, data };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // Carregar produtos do Supabase
    async carregarProdutos() {
        try {
            const supabase = window.supabaseManager.getClient();
            
            const { data, error } = await supabase
                .from(CONFIG.SUPABASE.TABLE_NAME)
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                throw error;
            }

            this.produtos = data || [];
            return { success: true, data: this.produtos };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // Obter produtos locais
    getProdutos() {
        return this.produtos;
    }

    // Validar dados do produto
    validarProduto(dadosProduto) {
        const errors = [];

        if (!dadosProduto.nome || dadosProduto.nome.trim().length === 0) {
            errors.push('Nome do produto é obrigatório');
        }

        if (!dadosProduto.valor || dadosProduto.valor <= 0) {
            errors.push('Valor deve ser maior que zero');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }
}

// Instância global do gerenciador de produtos
window.produtoManager = new ProdutoManager();
