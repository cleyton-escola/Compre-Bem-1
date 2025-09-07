
// Módulo para gerenciar a interface da página de lista de produtos
class UIListaManager {
    constructor() {
        this.elements = {
            cardConfig: document.getElementById('card-config'),
            cardLista: document.getElementById('card-lista'),
            formConfig: document.getElementById('form-config'),
            produtosTableBody: document.getElementById('produtos-table-body'),
            emptyState: document.getElementById('empty-state'),
            modalOverlay: document.getElementById('modal-overlay'),
            produtoNome: document.getElementById('produto-nome'),
            btnCancelar: document.getElementById('btn-cancelar'),
            btnConfirmar: document.getElementById('btn-confirmar')
        };

        this.currentProductId = null;
        this.bindModalEvents();
    }

    // Mostrar card de lista e esconder configuração
    showListaCard() {
        this.elements.cardConfig.classList.add('hidden');
        this.elements.cardLista.classList.remove('hidden');
    }

    // Mostrar card de configuração
    showConfigCard() {
        this.elements.cardConfig.classList.remove('hidden');
        this.elements.cardLista.classList.add('hidden');
    }

    // Mostrar loading em um elemento
    showLoading(element) {
        element.classList.add('loading');
    }

    // Remover loading de um elemento
    hideLoading(element) {
        element.classList.remove('loading');
    }

    // Mostrar mensagem
    showMessage(message, type = 'info') {
        alert(message);
    }

    // Limpar tabela de produtos
    clearProductsTable() {
        this.elements.produtosTableBody.innerHTML = '';
    }

    // Mostrar estado vazio
    showEmptyState() {
        this.elements.emptyState.classList.remove('hidden');
        this.elements.produtosTableBody.parentElement.parentElement.classList.add('hidden');
    }

    // Esconder estado vazio
    hideEmptyState() {
        this.elements.emptyState.classList.add('hidden');
        this.elements.produtosTableBody.parentElement.parentElement.classList.remove('hidden');
    }

    // Adicionar produto à tabela com botão de exclusão
    addProductToTable(produto) {
        const row = document.createElement('tr');
        row.dataset.productId = produto.id;
        row.innerHTML = `
            <td class="table__cell">${produto.nome}</td>
            <td class="table__cell">${produto.descricao || '-'}</td>
            <td class="table__cell table__cell--value">R$ ${produto.valor.toFixed(2).replace('.', ',')}</td>
            <td class="table__cell table__cell--actions">
                <button class="btn btn--danger btn--small" onclick="uiListaManager.confirmDelete('${produto.id}', '${produto.nome}')">
                    🗑️ Excluir
                </button>
            </td>
        `;
        this.elements.produtosTableBody.appendChild(row);
    }

    // Carregar produtos na tabela
    loadProductsInTable(produtos) {
        this.clearProductsTable();
        
        if (!produtos || produtos.length === 0) {
            this.showEmptyState();
            return;
        }

        this.hideEmptyState();
        produtos.forEach(produto => {
            this.addProductToTable({
                id: produto.id,
                nome: produto[CONFIG.SUPABASE.COLUMNS.NOME],
                descricao: produto[CONFIG.SUPABASE.COLUMNS.DESCRICAO],
                valor: produto[CONFIG.SUPABASE.COLUMNS.VALOR]
            });
        });
    }

    // Confirmar exclusão do produto
    confirmDelete(productId, productName) {
        this.currentProductId = productId;
        this.elements.produtoNome.textContent = productName;
        this.elements.modalOverlay.classList.remove('hidden');
    }

    // Fechar modal
    closeModal() {
        this.elements.modalOverlay.classList.add('hidden');
        this.currentProductId = null;
    }

    // Remover linha da tabela
    removeProductFromTable(productId) {
        const row = this.elements.produtosTableBody.querySelector(`[data-product-id="${productId}"]`);
        if (row) {
            row.remove();
        }

        // Verificar se não há mais produtos
        if (this.elements.produtosTableBody.children.length === 0) {
            this.showEmptyState();
        }
    }

    // Vincular eventos do modal
    bindModalEvents() {
        // Fechar modal ao clicar em cancelar
        this.elements.btnCancelar.addEventListener('click', () => {
            this.closeModal();
        });

        // Fechar modal ao clicar fora dele
        this.elements.modalOverlay.addEventListener('click', (e) => {
            if (e.target === this.elements.modalOverlay) {
                this.closeModal();
            }
        });

        // Confirmar exclusão
        this.elements.btnConfirmar.addEventListener('click', async () => {
            if (this.currentProductId) {
                await window.produtoListaManager.excluirProduto(this.currentProductId);
            }
        });
    }
}

// Instância global do gerenciador de UI da lista
window.uiListaManager = new UIListaManager();
