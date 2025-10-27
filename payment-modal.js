class PaymentModal extends HTMLElement {
    constructor() {
        super();
        this.amount = 0;
        this.paymentType = '';
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.render();
    }

    show(amount, paymentType = 'pix') {
        this.amount = amount;
        this.paymentType = paymentType;
        this.render();
        this.style.display = 'block';
    }

    hide() {
        this.style.display = 'none';
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.8);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                }
                
                .modal-content {
                    background: #1f2937;
                    border-radius: 0.75rem;
                    padding: 2rem;
                    max-width: 400px;
                    width: 90%;
                    max-height: 90vh;
                    overflow-y: auto;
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
                
                h3 {
                    margin: 0 0 1rem 0;
                    font-size: 1.5rem;
                    font-weight: bold;
                }
                
                .qr-code {
                    background: white;
                    padding: 1rem;
                    border-radius: 0.5rem;
                    margin: 1rem 0;
                    text-align: center;
                }
                
                .pix-code {
                    background: #374151;
                    padding: 0.75rem;
                    border-radius: 0.375rem;
                    font-family: monospace;
                    word-break: break-all;
                    margin: 1rem 0;
                }
                
                .action-button {
                    width: 100%;
                    padding: 0.75rem;
                    border: none;
                    border-radius: 0.375rem;
                    font-weight: 600;
                    cursor: pointer;
                    margin-top: 1rem;
                }
                
                .primary-button {
                    background: #10B981;
                    color: white;
                }
                
                .primary-button:hover {
                    background: #059669;
                }
                
                .secondary-button {
                    background: #6B7280;
                    color: white;
                }
                
                .secondary-button:hover {
                    background: #4B5563;
                }
            </style>
            
            <div class="modal-overlay" onclick="this.hide()">
                <div class="modal-content" onclick="event.stopPropagation()">
                    <button class="close-button" onclick="this.hide()">
                        <i data-feather="x"></i>
                    </button>
                    
                    ${this.paymentType === 'pix' ? `
                        <h3>Pagamento via PIX</h3>
                        <p>Valor: R$ ${this.amount.toFixed(2)}</p>
                        <div class="qr-code">
                            <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=pix-${this.amount}" 
                                 alt="QR Code PIX">
                        </div>
                        <p class="text-sm">Escaneie o QR Code com seu app bancário</p>
                        <div class="pix-code">
                            pix-${this.amount}-${Date.now()}
                        </div>
                        <button class="action-button primary-button" onclick="navigator.clipboard.writeText('pix-${this.amount}-${Date.now()}').then(() => alert('Código copiado!'))">
                            Copiar Código PIX
                        </button>
                    ` : `
                        <h3>Boleto Bancário</h3>
                        <p>Valor: R$ ${this.amount.toFixed(2)}</p>
                        <p>O boleto será processado em até 2 dias úteis.</p>
                        <button class="action-button primary-button" onclick="window.open('/boleto-${this.amount}.pdf', '_blank')">
                            Imprimir Boleto
                        </button>
                    `}
                    
                    <button class="action-button secondary-button" onclick="this.hide()">
                        Fechar
                    </button>
                </div>
            </div>
        `;
        
        setTimeout(() => {
            if (window.feather) {
                window.feather.replace({ 
                    'width': 20, 
                    'height': 20 
                });
            }
        }, 100);
    }
}

customElements.define('payment-modal', PaymentModal);