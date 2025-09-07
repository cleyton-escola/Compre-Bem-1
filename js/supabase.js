
// Módulo para gerenciar a conexão com o Supabase
class SupabaseManager {
    constructor() {
        this.client = null;
        this.isConnected = false;
    }

    // Conectar ao Supabase
    connect(url, apiKey) {
        try {
            this.client = window.supabase.createClient(url, apiKey);
            this.isConnected = true;
            return { success: true };
        } catch (error) {
            this.isConnected = false;
            return { success: false, error: error.message };
        }
    }

    // Verificar se está conectado
    checkConnection() {
        return this.isConnected && this.client !== null;
    }

    // Obter cliente do Supabase
    getClient() {
        if (!this.checkConnection()) {
            throw new Error('Não conectado ao Supabase');
        }
        return this.client;
    }

    // Desconectar
    disconnect() {
        this.client = null;
        this.isConnected = false;
    }
}

// Instância global do gerenciador
window.supabaseManager = new SupabaseManager();
