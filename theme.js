(function() {
    const config = window.CONFIG;
    
    function applyTheme() {
        const root = document.documentElement;
        
        root.style.setProperty('--primary', config.colors.primary);
        root.style.setProperty('--secondary', config.colors.secondary);
        root.style.setProperty('--accent', config.colors.accent);
        root.style.setProperty('--bg-start', config.colors.backgroundStart);
        root.style.setProperty('--bg-end', config.colors.backgroundEnd);
        root.style.setProperty('--text-dark', config.colors.textDark);
        root.style.setProperty('--text-light', config.colors.textLight);
        
        // anime glow effects
        root.style.setProperty('--glow-pink', '0 0 20px #FF69B4, 0 0 40px #FF1493, 0 0 60px #FFB6C1');
        root.style.setProperty('--glow-blue', '0 0 20px #4169E1, 0 0 40px #1E90FF, 0 0 60px #87CEEB');
        root.style.setProperty('--glow-gold', '0 0 20px #FFD700, 0 0 40px #FFA500, 0 0 60px #FF8C00');
        root.style.setProperty('--glow-rainbow', '0 0 20px #ff0000, 0 0 40px #ff8800, 0 0 60px #ffff00, 0 0 80px #00ff00, 0 0 100px #0088ff, 0 0 120px #8800ff');
        
        // Set handwriting font from config
        if (config.writing && config.writing.handwrittenFont) {
            root.style.setProperty('--handwriting-font', config.writing.handwrittenFont);
        }
    }

    // also apply anime theme colors dynamically
    function applyAnimeColors() {
        if (!config.anime || !config.anime.enabled) return;
        
        // subtle color cycling will be handled by script.js
        // this just sets initial values
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            applyTheme();
            applyAnimeColors();
        });
    } else {
        applyTheme();
        applyAnimeColors();
    }
})();