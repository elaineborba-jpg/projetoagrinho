/* Configurações Globais e Cores da Natureza */
:root {
    --primary-color: #2e7d32; /* Verde Sustentável */
    --secondary-color: #81c784;
    --accent-color: #ffb74d; /* Laranja Sol / Energia */
    --background-color: #f1f8e9; /* Fundo claro e orgânico */
    --text-color: #333333;
    --card-bg: #ffffff;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    background-color: var(--background-color);
    color: var(--text-color);
    padding-bottom: 70px; /* Espaço para não cobrir o menu inferior */
}

/* Header e Frase de Impacto */
.app-header {
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    color: white;
    padding: 20px;
    text-align: center;
    border-radius: 0 0 20px 20px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.logo-area h1 {
    font-size: 24px;
    font-weight: bold;
}

.logo-area h1 span {
    color: var(--accent-color);
}

.frase-impacto blockquote {
    font-style: italic;
    font-size: 13px;
    margin-top: 10px;
    opacity: 0.9;
}

/* Conteúdo Principal */
.app-content {
    padding: 20px;
}

/* Controle de Exibição das Abas */
.tab-content {
    display: none;
}

.tab-content.active {
    display: block;
    animation: fadeIn 0.4s ease;
}

h2 {
    color: var(--primary-color);
    font-size: 20px;
    margin-bottom: 5px;
}

.subtitle {
    font-size: 14px;
    color: #666;
    margin-bottom: 20px;
}

/* Elementos Visuais: Cards de Missão */
.card-missao, .card-material {
    background-color: var(--card-bg);
    border-radius: 15px;
    padding: 15px;
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 15px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.card-missao.bloqueado {
    opacity: 0.6;
}

.missao-icon {
    background-color: #e8f5e9;
    color: var(--primary-color);
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
}

.missao-info {
    flex-grow: 1;
}

.missao-info h3 {
    font-size: 16px;
    margin-bottom: 5px;
}

.missao-info p {
    font-size: 12px;
    color: #777;
    margin-bottom: 8px;
}

/* Barra de Progresso Gamificada */
.progress-bar {
    background-color: #e0e0e0;
    border-radius: 10px;
    height: 6px;
    width: 100%;
    overflow: hidden;
}

.progress-bar span {
    display: block;
    height: 100%;
    background-color: var(--accent-color);
}

/* Botões */
.btn-jogar, .btn-download, .btn-primary {
    background-color: var(--primary-color);
    color: white;
    border: none;
    padding: 8px 15px;
    border-radius: 20px;
    cursor: pointer;
    font-weight: bold;
    transition: background 0.2s;
}

.btn-jogar:disabled {
    background-color: #bbb;
    cursor: not-allowed;
}

/* Diário de Campo */
.novo-post textarea {
    width: 100%;
    height: 100px;
    border: 1px solid #ddd;
    border-radius: 10px;
    padding: 10px;
    resize: none;
}

.post-actions {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
}

.btn-secondary {
    background-color: #e0e0e0;
    border: none;
    padding: 8px 15px;
    border-radius: 20px;
    cursor: pointer;
}

/* Grid da Enciclopédia */
.grid-enciclopedia {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
}

.item-verde {
    background-color: white;
    padding: 20px;
    border-radius: 15px;
    text-align: center;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.item-verde i {
    font-size: 30px;
    color: var(--primary-color);
    margin-bottom: 10px;
}

/* Barra de Navegação Inferior (Fixa) */
.bottom-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 65px;
    background-color: white;
    display: flex;
    justify-content: space-around;
    align-items: center;
    box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
    z-index: 1000;
}

.nav-item {
    background: none;
    border: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #888;
    cursor: pointer;
    font-size: 12px;
    gap: 4px;
}

.nav-item i {
    font-size: 20px;
}

.nav-item.active {
    color: var(--primary-color);
    font-weight: bold;
}

/* Animação suave de transição */
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}