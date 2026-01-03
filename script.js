class BasketballStatsApp {
    constructor() {
        this.players = [];
        this.matches = [];
        this.currentTab = 'players';
        this.init();
    }

    init() {
        this.loadFromLocalStorage();
        this.setupEventListeners();
        this.renderPlayers();
        this.updatePlayerSelect();
        this.setTodayDate();
    }

    setupEventListeners() {
        // Navigation tabs
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Player management
        document.getElementById('add-player-btn').addEventListener('click', () => this.showPlayerModal());
        document.getElementById('player-form').addEventListener('submit', (e) => this.handleAddPlayer(e));
        document.getElementById('cancel-player').addEventListener('click', () => this.hidePlayerModal());

        // Match management
        document.getElementById('save-match-btn').addEventListener('click', () => this.saveMatch());
        document.getElementById('player-select').addEventListener('change', (e) => this.displayPlayerStats(e.target.value));

        // Modal close on outside click
        document.getElementById('player-modal').addEventListener('click', (e) => {
            if (e.target.id === 'player-modal') {
                this.hidePlayerModal();
            }
        });
    }

    switchTab(tabName) {
        // Update nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.toggle('active', tab.id === `${tabName}-tab`);
        });

        this.currentTab = tabName;

        if (tabName === 'match') {
            this.renderMatchStats();
        } else if (tabName === 'stats') {
            this.updatePlayerSelect();
        }
    }

    showPlayerModal() {
        document.getElementById('player-modal').classList.add('active');
        document.getElementById('player-name').focus();
    }

    hidePlayerModal() {
        document.getElementById('player-modal').classList.remove('active');
        document.getElementById('player-form').reset();
    }

    handleAddPlayer(e) {
        e.preventDefault();
        
        const name = document.getElementById('player-name').value.trim();
        const number = parseInt(document.getElementById('player-number').value) || 0;

        if (!name) return;

        const player = {
            id: Date.now().toString(),
            name: name,
            number: number,
            totalStats: {
                points: 0,
                rebounds: 0,
                assists: 0,
                steals: 0,
                blocks: 0,
                turnovers: 0,
                fouls: 0
            },
            matchesPlayed: 0
        };

        this.players.push(player);
        this.saveToLocalStorage();
        this.renderPlayers();
        this.updatePlayerSelect();
        this.hidePlayerModal();
    }

    renderPlayers() {
        const playersList = document.getElementById('players-list');
        
        if (this.players.length === 0) {
            playersList.innerHTML = `
                <div class="empty-state">
                    <p>Aucun joueur ajouté</p>
                    <button class="btn btn-primary" onclick="app.showPlayerModal()">+ Ajouter un joueur</button>
                </div>
            `;
            return;
        }

        playersList.innerHTML = this.players.map(player => `
            <div class="player-card">
                <div class="player-number">#${player.number}</div>
                <div class="player-name">${player.name}</div>
                <div class="player-stats">
                    <div>Matchs joués: ${player.matchesPlayed}</div>
                    <div>Moyenne points: ${player.matchesPlayed > 0 ? (player.totalStats.points / player.matchesPlayed).toFixed(1) : '0'}</div>
                </div>
            </div>
        `).join('');
    }

    renderMatchStats() {
        const matchStats = document.getElementById('match-stats');
        
        if (this.players.length === 0) {
            matchStats.innerHTML = `
                <div class="empty-state">
                    <p>Ajoutez d'abord des joueurs pour enregistrer un match</p>
                    <button class="btn btn-primary" onclick="app.switchTab('players'); app.showPlayerModal()">+ Ajouter un joueur</button>
                </div>
            `;
            return;
        }

        matchStats.innerHTML = this.players.map(player => `
            <div class="player-match-stats">
                <h4>${player.name} #${player.number}</h4>
                <div class="stats-inputs">
                    <div class="stat-input-group">
                        <label>Points</label>
                        <input type="number" min="0" data-player="${player.id}" data-stat="points" value="0">
                    </div>
                    <div class="stat-input-group">
                        <label>Rebonds</label>
                        <input type="number" min="0" data-player="${player.id}" data-stat="rebounds" value="0">
                    </div>
                    <div class="stat-input-group">
                        <label>Passes</label>
                        <input type="number" min="0" data-player="${player.id}" data-stat="assists" value="0">
                    </div>
                    <div class="stat-input-group">
                        <label>Interceptions</label>
                        <input type="number" min="0" data-player="${player.id}" data-stat="steals" value="0">
                    </div>
                    <div class="stat-input-group">
                        <label>Contres</label>
                        <input type="number" min="0" data-player="${player.id}" data-stat="blocks" value="0">
                    </div>
                    <div class="stat-input-group">
                        <label>Pertes</label>
                        <input type="number" min="0" data-player="${player.id}" data-stat="turnovers" value="0">
                    </div>
                    <div class="stat-input-group">
                        <label>Fautes</label>
                        <input type="number" min="0" data-player="${player.id}" data-stat="fouls" value="0">
                    </div>
                </div>
            </div>
        `).join('');
    }

    saveMatch() {
        if (this.players.length === 0) {
            alert('Ajoutez d\'abord des joueurs');
            return;
        }

        const date = document.getElementById('match-date').value;
        const opponent = document.getElementById('match-opponent').value.trim();

        if (!date) {
            alert('Veuillez sélectionner une date pour le match');
            return;
        }

        const matchStats = {};
        let hasStats = false;

        // Collecter les statistiques de chaque joueur
        document.querySelectorAll('.player-match-stats input').forEach(input => {
            const playerId = input.dataset.player;
            const stat = input.dataset.stat;
            const value = parseInt(input.value) || 0;

            if (!matchStats[playerId]) {
                matchStats[playerId] = {};
            }
            matchStats[playerId][stat] = value;

            if (value > 0) {
                hasStats = true;
            }
        });

        if (!hasStats) {
            alert('Veuillez entrer au moins une statistique');
            return;
        }

        // Créer l'objet match
        const match = {
            id: Date.now().toString(),
            date: date,
            opponent: opponent,
            stats: matchStats
        };

        this.matches.push(match);

        // Mettre à jour les statistiques totales des joueurs
        Object.keys(matchStats).forEach(playerId => {
            const player = this.players.find(p => p.id === playerId);
            if (player) {
                player.matchesPlayed++;
                Object.keys(matchStats[playerId]).forEach(stat => {
                    player.totalStats[stat] += matchStats[playerId][stat];
                });
            }
        });

        this.saveToLocalStorage();
        this.renderPlayers();
        
        // Réinitialiser le formulaire de match
        document.getElementById('match-date').value = this.getTodayDate();
        document.getElementById('match-opponent').value = '';
        this.renderMatchStats();

        alert('Match sauvegardé avec succès!');
    }

    updatePlayerSelect() {
        const playerSelect = document.getElementById('player-select');
        
        playerSelect.innerHTML = '<option value="">Sélectionner un joueur</option>' +
            this.players.map(player => 
                `<option value="${player.id}">${player.name} #${player.number}</option>`
            ).join('');
    }

    displayPlayerStats(playerId) {
        const statsDisplay = document.getElementById('stats-display');
        
        if (!playerId) {
            statsDisplay.innerHTML = '<div class="empty-state"><p>Sélectionnez un joueur pour voir ses statistiques</p></div>';
            return;
        }

        const player = this.players.find(p => p.id === playerId);
        if (!player) return;

        // Calculer les moyennes
        const avgStats = {};
        Object.keys(player.totalStats).forEach(stat => {
            avgStats[stat] = player.matchesPlayed > 0 ? (player.totalStats[stat] / player.matchesPlayed).toFixed(1) : '0';
        });

        // Récupérer les statistiques des matchs individuels
        const playerMatches = this.matches
            .filter(match => match.stats[playerId])
            .map(match => ({
                date: match.date,
                opponent: match.opponent,
                stats: match.stats[playerId]
            }))
            .sort((a, b) => new Date(b.date) - new Date(a.date));

        statsDisplay.innerHTML = `
            <div class="player-overall-stats">
                <h3>${player.name} #${player.number}</h3>
                <p>Matchs joués: ${player.matchesPlayed}</p>
                
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-value">${avgStats.points}</div>
                        <div class="stat-label">Points/match</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${avgStats.rebounds}</div>
                        <div class="stat-label">Rebonds/match</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${avgStats.assists}</div>
                        <div class="stat-label">Passes/match</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${avgStats.steals}</div>
                        <div class="stat-label">Interceptions/match</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${avgStats.blocks}</div>
                        <div class="stat-label">Contres/match</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${avgStats.turnovers}</div>
                        <div class="stat-label">Pertes/match</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${avgStats.fouls}</div>
                        <div class="stat-label">Fautes/match</div>
                    </div>
                </div>
            </div>
            
            ${playerMatches.length > 0 ? `
                <div class="player-overall-stats">
                    <h4>Matchs récents</h4>
                    <div style="margin-top: 20px;">
                        ${playerMatches.slice(0, 5).map(match => `
                            <div style="background: white; padding: 15px; margin-bottom: 10px; border-radius: 8px; border: 2px solid #e9ecef;">
                                <strong>${new Date(match.date).toLocaleDateString('fr-FR')}</strong>
                                ${match.opponent ? ` vs ${match.opponent}` : ''}
                                <div style="display: flex; gap: 15px; margin-top: 10px; font-size: 0.9rem;">
                                    <span>${match.stats.points} pts</span>
                                    <span>${match.stats.rebounds} reb</span>
                                    <span>${match.stats.assists} pas</span>
                                    <span>${match.stats.steals} int</span>
                                    <span>${match.stats.blocks} ctr</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        `;
    }

    setTodayDate() {
        document.getElementById('match-date').value = this.getTodayDate();
    }

    getTodayDate() {
        const today = new Date();
        return today.toISOString().split('T')[0];
    }

    saveToLocalStorage() {
        localStorage.setItem('basketballStats_players', JSON.stringify(this.players));
        localStorage.setItem('basketballStats_matches', JSON.stringify(this.matches));
    }

    loadFromLocalStorage() {
        const playersData = localStorage.getItem('basketballStats_players');
        const matchesData = localStorage.getItem('basketballStats_matches');

        if (playersData) {
            this.players = JSON.parse(playersData);
        }

        if (matchesData) {
            this.matches = JSON.parse(matchesData);
        }
    }
}

// Initialiser l'application
const app = new BasketballStatsApp();
