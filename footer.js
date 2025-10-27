class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background: #111827;
                    color: #9ca3af;
                    padding: 3rem 2rem;
                    margin-top: auto;
                }
                
                .footer-content {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 2rem;
                }
                
                .footer-section h3 {
                    color: white;
                    margin-bottom: 1rem;
                    font-size: 1.125rem;
                    font-weight: 600;
                }
                
                .footer-section ul {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                
                .footer-section li {
                    margin-bottom: 0.5rem;
                }
                
                .footer-section a {
                    color: #9ca3af;
                    text-decoration: none;
                    transition: color 0.2s;
                }
                
                .footer-section a:hover {
                    color: #10B981;
                }
                
                .legal {
                    border-top: 1px solid #374151;
                    margin-top: 2rem;
                    padding-top: 2rem;
                    text-align: center;
                    font-size: 0.875rem;
                }
                
                .age-warning {
                    background: #dc2626;
                    color: white;
                    padding: 0.5rem;
                    text-align: center;
                    font-size: 0.875rem;
                    font-weight: 600;
                }
            </style>
<footer>
                <div class="footer-content">
                    <div class="footer-section">
                        <h3>BetMax Brasil</h3>
                        <p>A plataforma de apostas esportivas mais segura e confiável do Brasil. Odds competitivas e experiência premium.</p>
                    </div>
                    <div class="footer-section">
                        <h3>Esportes</h3>
                        <ul>
                            <li><a href="/futebol.html">Futebol</a></li>
                            <li><a href="/basquete.html">Basquete</a></li>
                            <li><a href="/esports.html">Esports</a></li>
                            <li><a href="/f1.html">F1</a></li>
                            <li><a href="/esportes.html">Ver Todos</a></li>
                        </ul>
                    </div>
                    <div class="footer-section">
                        <h3>Suporte</h3>
                        <ul>
                            <li><a href="/suporte.html">Central de Suporte</a></li>
                            <li><a href="/contato.html">Contato</a></li>
                            <li><a href="/faq.html">Perguntas Frequentes</a></li>
                            <li><a href="/termos.html">Termos de Uso</a></li>
                        </ul>
                    </div>
<div class="footer-section">
                        <h3>Pagamentos</h3>
                        <ul>
                            <li><a href="/pix.html">PIX</a></li>
                            <li><a href="/cartao.html">Cartão de Crédito</a></li>
                            <li><a href="/boleto.html">Boleto</a></li>
                            <li><a href="/carteiras.html">Carteiras Digitais</a></li>
                        </ul>
                    </div>
                </div>
                
                <div class="legal">
                    <p>&copy; 2024 BetMax Brasil. CNPJ: 12.345.678/0001-90. Todas as operações são regulamentadas pela legislação brasileira.</p>
                    <p>Jogue com responsabilidade. Em caso de problemas com o jogo, ligue 0800 721 8686.</p>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);