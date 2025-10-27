class CustomAuthModal extends HTMLElement {
    constructor() {
        super();
        this.visible = false;
        this.mode = 'login';
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.render();
        this.setupEventListeners();
    }

    show(mode = 'login') {
        this.mode = mode;
        this.visible = true;
        this.render();
    }

    hide() {
        this.visible = false;
        this.render();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                .modal-overlay {
                    display: ${this.visible ? 'flex' : 'none'};
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.8);
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                }
                
                .modal-content {
                    background: #1f2937;
                    border-radius: 0.75rem;
                    padding: 2rem;
                    width: 90%;
                    max-width: 400px;
                    position: relative;
                }
                
                .close-button {
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    background: none;
                    border: none;
                    color: #9ca3af;
                    cursor: pointer;
                }
                
                .tabs {
                    display: flex;
                    margin-bottom: 2rem;
                    border-bottom: 1px solid #374151;
                }
                
                .tab {
                    flex: 1;
                    padding: 1rem;
                    text-align: center;
                    cursor: pointer;
                    border-bottom: 2px solid transparent;
                }
                
                .tab.active {
                    border-bottom-color: #10B981;
                    color: #10B981;
                }
                
                .form-group {
                    margin-bottom: 1rem;
                }
                
                .form-group label {
                    display: block;
                    margin-bottom: 0.5rem;
                    color: #d1d5db;
                }
                
                .form-group input {
                    width: 100%;
                    padding: 0.75rem;
                    border: 1px solid #374151;
                    border-radius: 0.375rem;
                    background: #111827;
                    color: white;
                }
                
                .submit-button {
                    width: 100%;
                    padding: 0.75rem;
                    background: #10B981;
                    color: white;
                    border: none;
                    border-radius: 0.375rem;
                    font-weight: 600;
                    cursor: pointer;
                    margin-top: 1rem;
                }
                
                .submit-button:hover {
                    background: #059669;
                }
                
                .error-message {
                    color: #ef4444;
                    font-size: 0.875rem;
                    margin-top: 0.5rem;
                }
            </style>
            
            <div class="modal-overlay" onclick="this.hide()">
                <div class="modal-content" onclick="event.stopPropagation()">
                    <button class="close-button" onclick="this.hide()">
                        <i data-feather="x"></i>
                    </button>
                    
                    <div class="tabs">
                        <div class="tab ${this.mode === 'login' ? 'active' : ''}" 
                             onclick="this.setMode('login')">Entrar</div>
                        <div class="tab ${this.mode === 'register' ? 'active' : ''}" 
                             onclick="this.setMode('register')">Cadastrar</div>
                    </div>
                    
                    <form id="auth-form">
                        ${this.mode === 'register' ? `
                            <div class="form-group">
                                <label for="name">Nome Completo</label>
                                <input type="text" id="name" name="name" required>
                            </div>
                            <div class="form-group">
                                <label for="cpf">CPF</label>
                                <input type="text" id="cpf" name="cpf" required>
                            </div>
                        ` : ''}
                        
                        <div class="form-group">
                            <label for="email">E-mail</label>
                            <input type="email" id="email" name="email" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="password">Senha</label>
                            <input type="password" id="password" name="password" required>
                        </div>
                        
                        ${this.mode === 'register' ? `
                            <div class="form-group">
                                <label for="confirmPassword">Confirmar Senha</label>
                                <input type="password" id="confirmPassword" name="confirmPassword" required>
                            </div>
                        ` : ''}
                        
                        <button type="submit" class="submit-button">
                            ${this.mode === 'login' ? 'Entrar' : 'Cadastrar'}
                        </button>
                        
                        <div class="error-message" id="error-message"></div>
                    </form>
                </div>
            </div>
        `;
        
        // Initialize Feather icons
        setTimeout(() => {
            if (window.feather) {
                window.feather.replace({ 
                    'width': 20, 
                    'height': 20 
                });
            }
        }, 100);
    }

    setupEventListeners() {
        this.shadowRoot.addEventListener('click', (e) => {
            if (e.target.classList.contains('close-button') || 
                e.target.closest('.close-button')) {
                this.hide();
            }
            
            if (e.target.classList.contains('tab')) {
                this.setMode(e.target.textContent.toLowerCase());
            }
        });

        this.shadowRoot.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }

    setMode(mode) {
        this.mode = mode;
        this.render();
    }

    async handleSubmit() {
        const form = this.shadowRoot.getElementById('auth-form');
        const errorElement = this.shadowRoot.getElementById('error-message');
        const formData = new FormData(form);
        
        try {
            const endpoint = this.mode === 'login' ? '/auth/login' : '/auth/register';
            const response = await fetch(`https://api.betmaxbrasil.com/v1${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(Object.fromEntries(formData))
            });

            const data = await response.json();

            if (response.ok) {
                if (this.mode === 'login') {
                    localStorage.setItem('authToken', data.token);
                    window.currentUser = data.user;
                    this.hide();
                    location.reload();
                } else {
                    alert('Cadastro realizado com sucesso! Faça login para continuar.');
                    this.setMode('login');
                }
            } else {
                errorElement.textContent = data.message || 'Erro ao processar solicitação';
            }
        } catch (error) {
            errorElement.textContent = 'Erro de conexão. Tente novamente.';
        }
    }
}

customElements.define('custom-auth-modal', CustomAuthModal);

// Add global methods
window.CustomAuthModal = CustomAuthModal;