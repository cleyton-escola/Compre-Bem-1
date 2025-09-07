
// Módulo para gerenciar a interface do usuário
class UIManager {
    constructor() {
        this.elements = {
            cardConfig: document.getElementById('card-config'),
            cardCadastro: document.getElementById('card-cadastro'),
            cardProdutos: document.getElementById('card-produtos'),
            formConfig: document.getElementById('form-config'),
            formCadastro: document.getElementById('form-cadastro'),
            produtosTableBody: document.getElementById('produtos-table-body')
        };
    }

    // Mostrar card de cadastro e esconder configuração
    showCadastroCard() {
        this.elements.cardConfig.classList.add('hidden');
        this.elements.cardCadastro.classList.remove('hidden');
    }

    // Mostrar card de configuração
    showConfigCard() {
        this.elements.cardConfig.classList.remove('hidden');
        this.elements.cardCadastro.classList.add('hidden');
    }

    // Limpar formulário de cadastro
    clearCadastroForm() {
        this.elements.formCadastro.reset();
    }

    // Mostrar loading em um elemento
    showLoading(element) {
        element.classList.add('loading');
    }

    // Remover loading de um elemento
    hideLoading(element) {
        element.classList.remove('loading');
    }

    // Mostrar mensagem (pode ser expandido para usar toasts no futuro)
    showMessage(message, type = 'info') {
        alert(message); // Por enquanto usando alert, pode ser melhorado
    }

    // Adicionar produto à tabela (no início para mostrar mais recentes primeiro)
    addProductToTable(produto) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="table__cell">${produto.nome}</td>
            <td class="table__cell">${produto.descricao || '-'}</td>
            <td class="table__cell table__cell--value">R$ ${produto.valor.toFixed(2).replace('.', ',')}</td>
        `;
        // Inserir no início da tabela (primeiro filho)
        this.elements.produtosTableBody.insertBefore(row, this.elements.produtosTableBody.firstChild);
    }

    // Limpar tabela de produtos
    clearProductsTable() {
        this.elements.produtosTableBody.innerHTML = '';
    }

    // Carregar produtos na tabela
    loadProductsInTable(produtos) {
        this.clearProductsTable();
        produtos.forEach(produto => {
            this.addProductToTable({
                nome: produto[CONFIG.SUPABASE.COLUMNS.NOME],
                descricao: produto[CONFIG.SUPABASE.COLUMNS.DESCRICAO],
                valor: produto[CONFIG.SUPABASE.COLUMNS.VALOR]
            });
        });
    }
}

// Instância global do gerenciador de UI
window.uiManager = new UIManager();
