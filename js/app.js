
// Arquivo principal da aplicação - coordena todos os módulos
class App {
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

        // Evento de cadastro de produto
        document.getElementById('form-cadastro').addEventListener('submit', (event) => {
            this.handleProductSubmit(event);
        });
    }

    // Carregar dados iniciais
    loadInitialData() {
        // Por enquanto não há dados iniciais para carregar
        console.log('App inicializada com sucesso!');
    }

    // Gerenciar conexão com Supabase
    async handleSupabaseConnection(event) {
        event.preventDefault();

        const url = document.getElementById('urlSupabase').value;
        const apiKey = document.getElementById('apiKey').value;

        // Mostrar loading
        const submitButton = event.target.querySelector('button[type="submit"]');
        window.uiManager.showLoading(submitButton.parentElement);

        try {
            const result = window.supabaseManager.connect(url, apiKey);
            
            if (result.success) {
                window.uiManager.showMessage(CONFIG.MESSAGES.SUCCESS.CONNECTION);
                window.uiManager.showCadastroCard();
                
                // Carregar produtos existentes
                await this.loadExistingProducts();
            } else {
                window.uiManager.showMessage(CONFIG.MESSAGES.ERROR.CONNECTION);
            }
        } catch (error) {
            window.uiManager.showMessage(CONFIG.MESSAGES.ERROR.CONNECTION);
            console.error('Erro na conexão:', error);
        } finally {
            window.uiManager.hideLoading(submitButton.parentElement);
        }
    }

    // Gerenciar envio de produto
    async handleProductSubmit(event) {
        event.preventDefault();

        const dadosProduto = {
            nome: document.getElementById('nomeProduto').value,
            descricao: document.getElementById('descricaoProduto').value,
            valor: parseFloat(document.getElementById('valorProduto').value)
        };

        // Validar produto
        const validation = window.produtoManager.validarProduto(dadosProduto);
        if (!validation.isValid) {
            window.uiManager.showMessage('Erros de validação:\n' + validation.errors.join('\n'));
            return;
        }

        // Verificar conexão
        if (!window.supabaseManager.checkConnection()) {
            window.uiManager.showMessage(CONFIG.MESSAGES.ERROR.NO_CONNECTION);
            return;
        }

        // Mostrar loading
        const submitButton = event.target.querySelector('button[type="submit"]');
        window.uiManager.showLoading(submitButton.parentElement);

        try {
            const result = await window.produtoManager.salvarProduto(dadosProduto);
            
            if (result.success) {
                window.uiManager.showMessage(CONFIG.MESSAGES.SUCCESS.PRODUCT_SAVED);
                window.uiManager.clearCadastroForm();
                window.uiManager.addProductToTable(dadosProduto);
            } else {
                window.uiManager.showMessage(CONFIG.MESSAGES.ERROR.SAVE_PRODUCT + result.error);
            }
        } catch (error) {
            window.uiManager.showMessage(CONFIG.MESSAGES.ERROR.SAVE_PRODUCT + error.message);
            console.error('Erro ao salvar produto:', error);
        } finally {
            window.uiManager.hideLoading(submitButton.parentElement);
        }
    }

    // Carregar produtos existentes
    async loadExistingProducts() {
        try {
            const result = await window.produtoManager.carregarProdutos();
            
            if (result.success) {
                window.uiManager.loadProductsInTable(result.data);
            } else {
                console.error('Erro ao carregar produtos:', result.error);
            }
        } catch (error) {
            console.error('Erro ao carregar produtos:', error);
        }
    }
}

// Inicializar aplicação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
