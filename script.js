// Shared JavaScript across all pages

// API Configuration
const API_BASE_URL = 'https://api.betmaxbrasil.com/v1';
const SPORTS_API_KEY = 'your_sports_api_key_here';

// Global state
let currentUser = null;
let matches = [];

// Utility functions
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(amount);
};

const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

// Auth functions
const checkAuth = () => {
    const token = localStorage.getItem('authToken');
    if (token) {
        // Verify token with backend
        verifyToken(token);
    }
};

const verifyToken = async (token) => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/verify`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            const userData = await response.json();
            currentUser = userData;
            updateUIForAuth();
        } else {
            localStorage.removeItem('authToken');
        }
    } catch (error) {
        console.error('Token verification failed:', error);
    }
};
const updateUIForAuth = () => {
    const authButtons = document.querySelectorAll('[data-auth]');
    const userSection = document.querySelector('[data-user-section]');
    const balanceSection = document.querySelector('[data-balance-section]');
    
    if (currentUser) {
        authButtons.forEach(btn => btn.style.display = 'none');
        if (userSection) {
            userSection.style.display = 'flex';
            userSection.querySelector('[data-user-balance]').textContent = 
                formatCurrency(currentUser.balance);
            userSection.querySelector('[data-user-name]').textContent = 
                currentUser.name;
        }
        if (balanceSection) {
            balanceSection.style.display = 'flex';
            balanceSection.querySelector('[data-user-balance]').textContent = 
                formatCurrency(currentUser.balance);
        }
    } else {
        if (balanceSection) {
            balanceSection.style.display = 'none';
        }
        if (userSection) {
            userSection.style.display = 'none';
        }
        authButtons.forEach(btn => btn.style.display = 'block');
    }
};
// Match loading functions
const loadMatches = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/matches`);
        matches = await response.json();
        renderMatches();
    } catch (error) {
        console.error('Failed to load matches:', error);
        // Fallback to sample data
        loadSampleMatches();
    }
};
const loadSampleMatches = () => {
    matches = [
        {
            id: 1,
            homeTeam: 'São Paulo',
            awayTeam: 'Corinthians',
            date: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
            odds: {
                home: 2.10,
                draw: 3.25,
                away: 3.40
            },
            sport: 'football',
            category: 'Futebol'
        },
        {
            id: 2,
            homeTeam: 'Flamengo',
            awayTeam: 'Palmeiras',
            date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
            odds: {
                home: 1.85,
                draw: 3.40,
                away: 4.20
            },
            sport: 'football',
            category: 'Futebol'
        },
        {
            id: 3,
            homeTeam: 'Los Angeles Lakers',
            awayTeam: 'Golden State Warriors',
            date: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
            odds: {
                home: 1.95,
                draw: null,
                away: 1.85
            },
            sport: 'basketball',
            category: 'Basquete'
        },
        {
            id: 4,
            homeTeam: 'FaZe Clan',
            awayTeam: 'Team Liquid',
            date: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(),
            odds: {
                home: 1.65,
                draw: null,
                away: 2.20
            },
            sport: 'esports',
            category: 'Esports'
        },
        {
            id: 5,
            homeTeam: 'Red Bull Racing',
            awayTeam: 'Ferrari',
            date: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
            odds: {
                home: 1.45,
                draw: null,
                away: 2.75
            },
            sport: 'f1',
            category: 'F1'
        }
    ];
    renderMatches();
};
const renderMatches = () => {
    const container = document.getElementById('matches-container');
    if (!container) return;

    container.innerHTML = matches.map(match => `
        <div class="match-card bg-gray-800 rounded-lg p-6">
            <div class="flex justify-between items-center mb-4">
                <span class="text-sm text-gray-400">${formatDate(match.date)}</span>
                <span class="bg-primary text-white px-3 py-1 rounded-full text-sm">${match.category}</span>
            </div>
<div class="flex justify-between items-center mb-6">
                <div class="text-center flex-1">
                    <div class="w-16 h-16 bg-gray-700 rounded-full mx-auto mb-2"></div>
                    <span class="font-semibold">${match.homeTeam}</span>
                </div>
                <div class="text-2xl font-bold mx-4">VS</div>
                <div class="text-center flex-1">
                    <div class="w-16 h-16 bg-gray-700 rounded-full mx-auto mb-2"></div>
                    <span class="font-semibold">${match.awayTeam}</span>
                </div>
            </div>
            <div class="grid ${match.odds.draw ? 'grid-cols-3' : 'grid-cols-2'} gap-3">
                <button class="bet-button bg-primary hover:bg-green-600 py-3 rounded font-semibold transition-colors" 
                        onclick="placeBet(${match.id}, 'home', ${match.odds.home})">
                    ${match.odds.home}
                </button>
                ${match.odds.draw ? `
                <button class="bet-button bg-gray-700 hover:bg-gray-600 py-3 rounded font-semibold transition-colors"
                        onclick="placeBet(${match.id}, 'draw', ${match.odds.draw})">
                    ${match.odds.draw}
                </button>
                ` : ''}
                <button class="bet-button bg-secondary hover:bg-blue-600 py-3 rounded font-semibold transition-colors"
                        onclick="placeBet(${match.id}, 'away', ${match.odds.away})">
                    ${match.odds.away}
                </button>
            </div>
</div>
    `).join('');
};
// Bet placement function
const placeBet = async (matchId, outcome, odds) => {
    if (!currentUser) {
        showAuthModal();
        return;
    }

    const amount = prompt('Digite o valor da aposta (BRL):');
    if (!amount || isNaN(amount) || amount <= 0) {
        alert('Valor inválido!');
        return;
    }

    // Check if user has sufficient balance
    if (currentUser.balance < parseFloat(amount)) {
        const neededAmount = parseFloat(amount) - currentUser.balance;
        const topUpAmount = Math.max(neededAmount, 10); // Minimum top-up is R$ 10
        if (confirm(`Saldo insuficiente! Você precisa de R$ ${neededAmount.toFixed(2)} a mais. Deseja recarregar R$ ${topUpAmount.toFixed(2)}?`)) {
            // Store bet information for after top-up
            sessionStorage.setItem('pendingBet', JSON.stringify({
                matchId,
                outcome,
                odds,
                amount: parseFloat(amount)
            }));
            // Redirect to top-up page with calculated amount
            window.location.href = `/recarga.html?amount=${topUpAmount}`;
        }
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/bets`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('authToken')}`
            },
            body: JSON.stringify({
                matchId,
                outcome,
                odds,
                amount: parseFloat(amount)
            })
        });

        if (response.ok) {
            alert('Aposta realizada com sucesso!');
            // Update user balance
            checkAuth();
        } else {
            alert('Erro ao realizar aposta. Tente novamente.');
        }
    } catch (error) {
        console.error('Bet placement failed:', error);
        alert('Erro de conexão. Tente novamente.');
    }
};

// Check for pending bet after top-up
const checkPendingBet = () => {
    const pendingBet = sessionStorage.getItem('pendingBet');
    if (pendingBet && currentUser) {
        const bet = JSON.parse(pendingBet);
        // Check if user now has sufficient balance
        if (currentUser.balance >= bet.amount) {
            if (confirm('Deseja realizar a aposta pendente agora?')) {
                placeBet(bet.matchId, bet.outcome, bet.odds);
            }
            sessionStorage.removeItem('pendingBet');
        }
    }
};
// Modal control
const showAuthModal = () => {
    const modal = document.querySelector('custom-auth-modal');
    if (modal) {
        modal.show();
    }
};
// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    checkAuth().then(() => {
        checkPendingBet();
    });
    // Load additional dynamic content
});
