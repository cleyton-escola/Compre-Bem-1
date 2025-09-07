
// Aplicação principal para a página de lista de produtos
class AppLista {
    constructor() {
        this.init();
    }

    // Inicializar aplicação
    init() {
        this.bindEvents();
        this.loadInitialData();
    }

    // Vincular eventos
    bindEvents() {
        // Evento de conexão com Supabase
        document.getElementById('form-config').addEventListener('submit', (event) => {
            this.handleSupabaseConnection(event);
        });
    }

    // Carregar dados iniciais
    loadInitialData() {
        console.log('App de lista inicializada com sucesso!');
    }

    // Gerenciar conexão com Supabase
    async handleSupabaseConnection(event) {
        event.preventDefault();

        const url = document.getElementById('urlSupabase').value;
        const apiKey = document.getElementById('apiKey').value;

        // Mostrar loading
        const submitButton = event.target.querySelector('button[type="submit"]');
        window.uiListaManager.showLoading(submitButton);

        // Conectar ao Supabase
        const result = window.supabaseManager.connect(url, apiKey);

        // Remover loading
        window.uiListaManager.hideLoading(submitButton);

        if (result.success) {
            window.uiListaManager.showMessage(CONFIG.MESSAGES.SUCCESS.CONNECTION);
            window.uiListaManager.showListaCard();
            
            // Carregar produtos existentes
            await this.loadExistingProducts();
        } else {
            window.uiListaManager.showMessage(CONFIG.MESSAGES.ERROR.CONNECTION);
        }
    }

    // Carregar produtos existentes
    async loadExistingProducts() {
        try {
            const result = await window.produtoListaManager.carregarProdutos();
            
            if (result.success) {
                window.uiListaManager.loadProductsInTable(result.data);
            } else {
                console.error('Erro ao carregar produtos:', result.error);
                window.uiListaManager.showMessage(
                    (CONFIG.MESSAGES.ERROR.LOAD_PRODUCTS || 'Erro ao carregar produtos: ') + result.error
                );
            }
        } catch (error) {
            console.error('Erro ao carregar produtos:', error);
            window.uiListaManager.showMessage('Erro inesperado ao carregar produtos.');
        }
    }
}

// Inicializar aplicação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    window.appLista = new AppLista();
});
