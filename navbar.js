class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
                    padding: 1rem 2rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                    position: sticky;
                    top: 0;
                    z-index: 100;
                }
                
                .logo {
                    color: white;
                    font-weight: bold;
                    font-size: 1.5rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                
                .logo span {
                    color: #10B981;
                }
                
                .nav-links {
                    display: flex;
                    gap: 2rem;
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    align-items: center;
                }
                
                .nav-links a {
                    color: #d1d5db;
                    text-decoration: none;
                    transition: color 0.2s;
                    font-weight: 500;
                }
                
                .nav-links a:hover {
                    color: #10B981;
                }
                
                .auth-section {
                    display: flex;
                    gap: 1rem;
                    align-items: center;
                }
                .user-section {
                    display: none;
                    align-items: center;
                    gap: 1rem;
                }

                .balance-section {
                    display: none;
                    align-items: center;
                    gap: 0.5rem;
                    margin-right: 1rem;
                }

                .balance-display {
                    color: #10B981;
                    font-weight: 600;
                }
.balance {
                    background: #10B981;
                    padding: 0.5rem 1rem;
                    border-radius: 0.5rem;
                    font-weight: 600;
                }
                
                .mobile-menu {
                    display: none;
                }
                
                @media (max-width: 768px) {
                    nav {
                        padding: 1rem;
                    }
                    
                    .nav-links {
                        display: none;
                    }
                    
                    .mobile-menu {
                        display: block;
                    }
                    
                    .auth-section {
                        flex-direction: column;
                        gap: 0.5rem;
                    }
                }
            </style>
            <nav>
                <div class="logo">
                    <i data-feather="trending-up"></i>
                    BetMax<span>Brasil</span>
                </div>
                <ul class="nav-links">
                    <li><a href="/">Início</a></li>
                    <li><a href="/futebol.html">Futebol</a></li>
                    <li><a href="/basquete.html">Basquete</a></li>
                    <li><a href="/esports.html">Esports</a></li>
                    <li><a href="/f1.html">F1</a></li>
                    <li><a href="/ao-vivo.html">Ao Vivo</a></li>
                    <li><a href="/suporte.html">Suporte</a></li>
                </ul>
<div class="auth-section">
                    <div class="balance-section" data-balance-section>
                        <span class="balance-display bg-gray-700 px-3 py-2 rounded-lg text-sm font-semibold" data-user-balance>R$ 0,00</span>
                        <a href="/recarga.html" class="bg-secondary hover:bg-blue-600 text-white px-3 py-2 rounded text-sm font-semibold transition-colors ml-2">
                            Recarregar
                        </a>
                    </div>
                    <div class="user-section" data-user-section>
                        <span class="balance" data-user-balance>R$ 0,00</span>
                        <span data-user-name>Usuário</span>
                        <a href="/recarga.html" class="bg-secondary hover:bg-blue-600 text-white px-3 py-1 rounded text-sm font-semibold transition-colors">
                            Recarregar
                        </a>
                        <button onclick="logout()" class="text-gray-400 hover:text-white">
                            <i data-feather="log-out"></i>
                        </button>
</div>
                    <div data-auth>
                        <a href="/login.html" class="bg-primary hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors inline-block">
                            Entrar
                        </a>
                        <a href="/cadastro.html" class="border border-secondary text-secondary hover:bg-secondary hover:text-white px-4 py-2 rounded-lg font-semibold transition-colors inline-block ml-2">
                            Cadastrar
                        </a>
                    </div>
</div>
<div class="mobile-menu">
                    <i data-feather="menu"></i>
                </div>
            </nav>
        `;
        
        // Initialize Feather icons
        setTimeout(() => {
            if (window.feather) {
                window.feather.replace({ 
                    'width': 24, 
                    'height': 24 
                });
            }
        }, 100);
    }
}

customElements.define('custom-navbar', CustomNavbar);

// Global functions for auth
window.showAuthModal = (type = 'login') => {
    const modal = document.querySelector('custom-auth-modal');
    if (modal) {
        modal.show(type);
    }
};

window.logout = () => {
    localStorage.removeItem('authToken');
    window.currentUser = null;
    location.reload();
};