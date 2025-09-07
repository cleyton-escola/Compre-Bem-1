
// Módulo para gerenciar produtos na página de lista
class ProdutoListaManager {
    constructor() {
        this.produtos = [];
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

    // Excluir produto do Supabase
    async excluirProduto(productId) {
        try {
            const supabase = window.supabaseManager.getClient();
            
            const { error } = await supabase
                .from(CONFIG.SUPABASE.TABLE_NAME)
                .delete()
                .eq('id', productId);

            if (error) {
                throw error;
            }

            // Remover da lista local
            this.produtos = this.produtos.filter(p => p.id !== productId);
            
            // Remover da tabela
            window.uiListaManager.removeProductFromTable(productId);
            
            // Fechar modal
            window.uiListaManager.closeModal();
            
            // Mostrar mensagem de sucesso
            window.uiListaManager.showMessage(CONFIG.MESSAGES.SUCCESS.PRODUCT_DELETED || 'Produto excluído com sucesso!');
            
            return { success: true };
        } catch (error) {
            // Fechar modal mesmo com erro
            window.uiListaManager.closeModal();
            
            // Mostrar mensagem de erro
            window.uiListaManager.showMessage(
                (CONFIG.MESSAGES.ERROR.DELETE_PRODUCT || 'Erro ao excluir produto: ') + error.message
            );
            
            return { success: false, error: error.message };
        }
    }

    // Obter produtos locais
    getProdutos() {
        return this.produtos;
    }
}

// Instância global do gerenciador de produtos da lista
window.produtoListaManager = new ProdutoListaManager();
