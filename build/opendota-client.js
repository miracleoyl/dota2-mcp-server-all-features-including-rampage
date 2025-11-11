import axios from 'axios';
export class OpenDotaClient {
    client;
    baseURL = 'https://api.opendota.com/api';
    constructor(apiKey) {
        this.client = axios.create({
            baseURL: this.baseURL,
            timeout: 30000,
            params: apiKey ? { api_key: apiKey } : {},
        });
    }
    async getPlayer(accountId) {
        try {
            const response = await this.client.get(`/players/${accountId}`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch player ${accountId}: ${error}`);
        }
    }
    async getPlayerMatches(accountId, options = {}) {
        try {
            const response = await this.client.get(`/players/${accountId}/matches`, {
                params: options,
            });
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch matches for player ${accountId}: ${error}`);
        }
    }
    async getPlayerPeers(accountId, options = {}) {
        try {
            const response = await this.client.get(`/players/${accountId}/peers`, {
                params: options,
            });
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch peers for player ${accountId}: ${error}`);
        }
    }
    async getMatch(matchId) {
        try {
            const response = await this.client.get(`/matches/${matchId}`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch match ${matchId}: ${error}`);
        }
    }
    async getHeroes() {
        try {
            const response = await this.client.get('/heroes');
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch heroes: ${error}`);
        }
    }
    async getPlayerRecentMatches(accountId) {
        try {
            const response = await this.client.get(`/players/${accountId}/recentMatches`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch recent matches for player ${accountId}: ${error}`);
        }
    }
    async getPlayerWinLoss(accountId) {
        try {
            const response = await this.client.get(`/players/${accountId}/wl`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch win/loss for player ${accountId}: ${error}`);
        }
    }
    async getPlayerHeroes(accountId) {
        try {
            const response = await this.client.get(`/players/${accountId}/heroes`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch hero stats for player ${accountId}: ${error}`);
        }
    }
    async getPlayerTotals(accountId) {
        try {
            const response = await this.client.get(`/players/${accountId}/totals`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch totals for player ${accountId}: ${error}`);
        }
    }
    async getPlayerCounts(accountId) {
        try {
            const response = await this.client.get(`/players/${accountId}/counts`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch counts for player ${accountId}: ${error}`);
        }
    }
    async getPlayerHistograms(accountId, field) {
        try {
            const response = await this.client.get(`/players/${accountId}/histograms/${field}`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch histograms for player ${accountId}: ${error}`);
        }
    }
    async getPlayerRankings(accountId) {
        try {
            const response = await this.client.get(`/players/${accountId}/rankings`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch rankings for player ${accountId}: ${error}`);
        }
    }
    async getProPlayers() {
        try {
            const response = await this.client.get('/proPlayers');
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch pro players: ${error}`);
        }
    }
    async getProMatches() {
        try {
            const response = await this.client.get('/proMatches');
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch pro matches: ${error}`);
        }
    }
    async getLeaderboards(leaderboard) {
        try {
            const response = await this.client.get(`/leaderboards/${leaderboard}`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch leaderboard ${leaderboard}: ${error}`);
        }
    }
    async getHeroStats() {
        try {
            const response = await this.client.get('/heroStats');
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch hero stats: ${error}`);
        }
    }
    async getTeams() {
        try {
            const response = await this.client.get('/teams');
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch teams: ${error}`);
        }
    }
    async getTeam(teamId) {
        try {
            const response = await this.client.get(`/teams/${teamId}`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch team ${teamId}: ${error}`);
        }
    }
    async getTeamMatches(teamId) {
        try {
            const response = await this.client.get(`/teams/${teamId}/matches`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch matches for team ${teamId}: ${error}`);
        }
    }
    async getTeamPlayers(teamId) {
        try {
            const response = await this.client.get(`/teams/${teamId}/players`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch players for team ${teamId}: ${error}`);
        }
    }
    async getTeamHeroes(teamId) {
        try {
            const response = await this.client.get(`/teams/${teamId}/heroes`);
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch heroes for team ${teamId}: ${error}`);
        }
    }
    async searchPlayers(query) {
        try {
            const response = await this.client.get('/search', {
                params: { q: query }
            });
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to search players with query "${query}": ${error}`);
        }
    }
    async getDistributions() {
        try {
            const response = await this.client.get('/distributions');
            return response.data;
        }
        catch (error) {
            throw new Error(`Failed to fetch rank distributions: ${error}`);
        }
    }
    // Helper method to convert Steam64 ID to Steam32 account ID
    static steam64ToAccountId(steam64) {
        const steam64BigInt = BigInt(steam64);
        const accountId = steam64BigInt - BigInt('76561197960265728');
        return Number(accountId);
    }
    // Helper method to convert Steam32 account ID to Steam64 ID
    static accountIdToSteam64(accountId) {
        const steam64 = BigInt(accountId) + BigInt('76561197960265728');
        return steam64.toString();
    }
    // Helper method to get rank tier name
    static getRankName(rankTier) {
        if (!rankTier)
            return 'Unranked';
        const tier = rankTier % 10;
        const rank = Math.floor(rankTier / 10);
        const rankNames = ['', 'Herald', 'Guardian', 'Crusader', 'Archon', 'Legend', 'Ancient', 'Divine', 'Immortal'];
        const tierNames = ['', 'I', 'II', 'III', 'IV', 'V'];
        if (rank >= rankNames.length)
            return 'Unknown';
        if (rank === 8)
            return 'Immortal'; // Immortal doesn't have tiers
        return `${rankNames[rank]} ${tierNames[tier] || ''}`.trim();
    }
    // Helper method to format duration
    static formatDuration(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    // Helper method to format date
    static formatDate(timestamp) {
        return new Date(timestamp * 1000).toLocaleString();
    }
    // Helper method to get game mode name
    static getGameModeName(gameMode) {
        const gameModes = {
            0: 'Unknown',
            1: 'All Pick',
            2: 'Captain\'s Mode',
            3: 'Random Draft',
            4: 'Single Draft',
            5: 'All Random',
            6: 'Intro',
            7: 'Diretide',
            8: 'Reverse Captain\'s Mode',
            9: 'Greeviling',
            10: 'Tutorial',
            11: 'Mid Only',
            12: 'Least Played',
            13: 'Limited Heroes',
            14: 'Compendium Matchmaking',
            15: 'Custom',
            16: 'Captain\'s Draft',
            17: 'Balanced Draft',
            18: 'Ability Draft',
            19: 'Event',
            20: 'All Random Deathmatch',
            21: '1v1 Mid',
            22: 'All Draft',
            23: 'Turbo',
            24: 'Mutation'
        };
        return gameModes[gameMode] || `Mode ${gameMode}`;
    }
}
//# sourceMappingURL=opendota-client.js.map