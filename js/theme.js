
// Módulo para gerenciar temas da aplicação
class ThemeManager {
    constructor() {
        this.themes = ['light', 'dark', 'darker'];
        this.currentThemeIndex = 0;
        this.themeIcons = {
            light: '☀️',
            dark: '🌙',
            darker: '🌚'
        };
        
        this.init();
    }

    init() {
        // Carregar tema salvo ou usar o padrão
        const savedTheme = localStorage.getItem('app-theme') || 'light';
        this.currentThemeIndex = this.themes.indexOf(savedTheme);
        if (this.currentThemeIndex === -1) this.currentThemeIndex = 0;
        
        this.createToggleButton();
        this.applyTheme(this.themes[this.currentThemeIndex]);
    }

    createToggleButton() {
        const button = document.createElement('button');
        button.className = 'theme-toggle';
        button.setAttribute('aria-label', 'Alternar tema');
        button.setAttribute('title', 'Alternar tema');
        
        // Adicionar o botão ao body
        document.body.appendChild(button);
        
        // Adicionar evento de clique
        button.addEventListener('click', () => this.toggleTheme());
        
        // Atualizar ícone inicial
        this.updateToggleButton(button);
        
        this.toggleButton = button;
    }

    toggleTheme() {
        // Alternar para o próximo tema
        this.currentThemeIndex = (this.currentThemeIndex + 1) % this.themes.length;
        const newTheme = this.themes[this.currentThemeIndex];
        
        this.applyTheme(newTheme);
        this.updateToggleButton(this.toggleButton);
        
        // Salvar tema no localStorage
        localStorage.setItem('app-theme', newTheme);
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
    }

    updateToggleButton(button) {
        const currentTheme = this.themes[this.currentThemeIndex];
        const nextThemeIndex = (this.currentThemeIndex + 1) % this.themes.length;
        const nextTheme = this.themes[nextThemeIndex];
        
        button.textContent = this.themeIcons[nextTheme];
        button.setAttribute('title', `Alternar para tema ${this.getThemeName(nextTheme)}`);
    }

    getThemeName(theme) {
        const names = {
            light: 'claro',
            dark: 'escuro',
            darker: 'dark'
        };
        return names[theme] || theme;
    }

    getCurrentTheme() {
        return this.themes[this.currentThemeIndex];
    }
}

// Instância global do gerenciador de temas
window.themeManager = new ThemeManager();
