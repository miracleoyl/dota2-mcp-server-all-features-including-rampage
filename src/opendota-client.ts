import axios, { AxiosInstance } from 'axios';

export interface PlayerMatch {
  match_id: number;
  player_slot: number;
  radiant_win: boolean;
  duration: number;
  game_mode: number;
  lobby_type: number;
  hero_id: number;
  start_time: number;
  kills: number;
  deaths: number;
  assists: number;
  skill?: number;
  average_rank?: number;
  leaver_status: number;
  party_size?: number;
}

export interface PlayerPeer {
  account_id: number;
  last_played: number;
  win: number;
  games: number;
  with_win: number;
  with_games: number;
  against_win: number;
  against_games: number;
  with_gpm_sum: number;
  with_xpm_sum: number;
  personaname?: string;
  name?: string;
  is_contributor: boolean;
  is_subscriber: boolean;
  last_login?: string;
  avatar?: string;
  avatarfull?: string;
}

export interface Player {
  account_id: number;
  steamid?: string;
  avatar?: string;
  avatarmedium?: string;
  avatarfull?: string;
  profileurl?: string;
  personaname?: string;
  last_login?: string;
  full_history_time?: string;
  cheese?: number;
  fh_unavailable?: boolean;
  loccountrycode?: string;
  name?: string;
  country_code?: string;
  fantasy_role?: number;
  team_id?: number;
  team_name?: string;
  team_tag?: string;
  is_locked?: boolean;
  is_pro?: boolean;
  locked_until?: number;
  computed_mmr?: number;
  rank_tier?: number;
  leaderboard_rank?: number;
  solo_competitive_rank?: number;
  competitive_rank?: number;
}

export interface MatchDetail {
  match_id: number;
  duration: number;
  start_time: number;
  radiant_win: boolean;
  radiant_score: number;
  dire_score: number;
  players: Array<{
    account_id: number;
    player_slot: number;
    hero_id: number;
    kills: number;
    deaths: number;
    assists: number;
    multi_kills?: {
      [key: string]: number;
    };
    personaname?: string;
    name?: string;
    radiant_win: boolean;
    win: number;
    lose: number;
  }>;
  game_mode: number;
  lobby_type: number;
  skill?: number;
}

export interface Hero {
  id: number;
  name: string;
  localized_name: string;
  primary_attr: string;
  attack_type: string;
  roles: string[];
}

export interface PlayerStats {
  account_id: number;
  leaderboard_rank?: number;
  mmr_estimate?: {
    estimate: number;
    stdDev: number;
    n: number;
  };
  solo_competitive_rank?: number;
  competitive_rank?: number;
  rank_tier?: number;
  profile: {
    account_id: number;
    personaname?: string;
    name?: string;
    plus?: boolean;
    cheese?: number;
    steamid?: string;
    avatar?: string;
    avatarmedium?: string;
    avatarfull?: string;
    profileurl?: string;
    last_login?: string;
    loccountrycode?: string;
    status?: number;
  };
}

export interface HeroStats {
  hero_id: number;
  last_played: number;
  games: number;
  win: number;
  with_games: number;
  with_win: number;
  against_games: number;
  against_win: number;
}

export interface PlayerWinLoss {
  win: number;
  lose: number;
}

export interface PlayerTotals {
  field: string;
  n: number;
  sum: number;
}

export class OpenDotaClient {
  private client: AxiosInstance;
  private baseURL = 'https://api.opendota.com/api';

  constructor(apiKey?: string) {
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 30000,
      params: apiKey ? { api_key: apiKey } : {},
    });
  }

  async getPlayer(accountId: number): Promise<Player> {
    try {
      const response = await this.client.get(`/players/${accountId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch player ${accountId}: ${error}`);
    }
  }

  async getPlayerMatches(
    accountId: number,
    options: {
      limit?: number;
      offset?: number;
      win?: number;
      patch?: number;
      game_mode?: number;
      lobby_type?: number;
      region?: number;
      date?: number;
      lane_role?: number;
      hero_id?: number;
      is_radiant?: number;
      included_account_id?: number;
      excluded_account_id?: number;
      with_hero_id?: number;
      against_hero_id?: number;
      significant?: number;
      having?: number;
      sort?: string;
    } = {}
  ): Promise<PlayerMatch[]> {
    try {
      const response = await this.client.get(`/players/${accountId}/matches`, {
        params: options,
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch matches for player ${accountId}: ${error}`);
    }
  }

  async getPlayerPeers(
    accountId: number,
    options: {
      limit?: number;
      offset?: number;
      win?: number;
      patch?: number;
      game_mode?: number;
      lobby_type?: number;
      region?: number;
      date?: number;
      lane_role?: number;
      hero_id?: number;
      is_radiant?: number;
      included_account_id?: number;
      excluded_account_id?: number;
      with_hero_id?: number;
      against_hero_id?: number;
      significant?: number;
      having?: number;
      sort?: string;
    } = {}
  ): Promise<PlayerPeer[]> {
    try {
      const response = await this.client.get(`/players/${accountId}/peers`, {
        params: options,
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch peers for player ${accountId}: ${error}`);
    }
  }

  async getMatch(matchId: number): Promise<MatchDetail> {
    try {
      const response = await this.client.get(`/matches/${matchId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch match ${matchId}: ${error}`);
    }
  }

  async getHeroes(): Promise<Hero[]> {
    try {
      const response = await this.client.get('/heroes');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch heroes: ${error}`);
    }
  }

  async getPlayerRecentMatches(accountId: number): Promise<PlayerMatch[]> {
    try {
      const response = await this.client.get(`/players/${accountId}/recentMatches`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch recent matches for player ${accountId}: ${error}`);
    }
  }

  async getPlayerWinLoss(accountId: number): Promise<PlayerWinLoss> {
    try {
      const response = await this.client.get(`/players/${accountId}/wl`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch win/loss for player ${accountId}: ${error}`);
    }
  }

  async getPlayerHeroes(accountId: number): Promise<HeroStats[]> {
    try {
      const response = await this.client.get(`/players/${accountId}/heroes`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch hero stats for player ${accountId}: ${error}`);
    }
  }

  async getPlayerTotals(accountId: number): Promise<PlayerTotals[]> {
    try {
      const response = await this.client.get(`/players/${accountId}/totals`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch totals for player ${accountId}: ${error}`);
    }
  }

  async getPlayerCounts(accountId: number): Promise<any> {
    try {
      const response = await this.client.get(`/players/${accountId}/counts`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch counts for player ${accountId}: ${error}`);
    }
  }

  async getPlayerHistograms(accountId: number, field: string): Promise<any[]> {
    try {
      const response = await this.client.get(`/players/${accountId}/histograms/${field}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch histograms for player ${accountId}: ${error}`);
    }
  }

  async getPlayerRankings(accountId: number): Promise<any[]> {
    try {
      const response = await this.client.get(`/players/${accountId}/rankings`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch rankings for player ${accountId}: ${error}`);
    }
  }

  async getProPlayers(): Promise<any[]> {
    try {
      const response = await this.client.get('/proPlayers');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch pro players: ${error}`);
    }
  }

  async getProMatches(): Promise<any[]> {
    try {
      const response = await this.client.get('/proMatches');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch pro matches: ${error}`);
    }
  }

  async getLeaderboards(leaderboard: string): Promise<any[]> {
    try {
      const response = await this.client.get(`/leaderboards/${leaderboard}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch leaderboard ${leaderboard}: ${error}`);
    }
  }

  async getHeroStats(): Promise<any[]> {
    try {
      const response = await this.client.get('/heroStats');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch hero stats: ${error}`);
    }
  }

  async getTeams(): Promise<any[]> {
    try {
      const response = await this.client.get('/teams');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch teams: ${error}`);
    }
  }

  async getTeam(teamId: number): Promise<any> {
    try {
      const response = await this.client.get(`/teams/${teamId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch team ${teamId}: ${error}`);
    }
  }

  async getTeamMatches(teamId: number): Promise<any[]> {
    try {
      const response = await this.client.get(`/teams/${teamId}/matches`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch matches for team ${teamId}: ${error}`);
    }
  }

  async getTeamPlayers(teamId: number): Promise<any[]> {
    try {
      const response = await this.client.get(`/teams/${teamId}/players`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch players for team ${teamId}: ${error}`);
    }
  }

  async getTeamHeroes(teamId: number): Promise<any[]> {
    try {
      const response = await this.client.get(`/teams/${teamId}/heroes`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch heroes for team ${teamId}: ${error}`);
    }
  }

  async searchPlayers(query: string): Promise<any[]> {
    try {
      const response = await this.client.get('/search', {
        params: { q: query }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to search players with query "${query}": ${error}`);
    }
  }

  async getDistributions(): Promise<any> {
    try {
      const response = await this.client.get('/distributions');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch rank distributions: ${error}`);
    }
  }

  // Helper method to convert Steam64 ID to Steam32 account ID
  static steam64ToAccountId(steam64: string): number {
    const steam64BigInt = BigInt(steam64);
    const accountId = steam64BigInt - BigInt('76561197960265728');
    return Number(accountId);
  }

  // Helper method to convert Steam32 account ID to Steam64 ID
  static accountIdToSteam64(accountId: number): string {
    const steam64 = BigInt(accountId) + BigInt('76561197960265728');
    return steam64.toString();
  }

  // Helper method to get rank tier name
  static getRankName(rankTier?: number): string {
    if (!rankTier) return 'Unranked';
    
    const tier = rankTier % 10;
    const rank = Math.floor(rankTier / 10);
    
    const rankNames = ['', 'Herald', 'Guardian', 'Crusader', 'Archon', 'Legend', 'Ancient', 'Divine', 'Immortal'];
    const tierNames = ['', 'I', 'II', 'III', 'IV', 'V'];
    
    if (rank >= rankNames.length) return 'Unknown';
    if (rank === 8) return 'Immortal'; // Immortal doesn't have tiers
    
    return `${rankNames[rank]} ${tierNames[tier] || ''}`.trim();
  }

  // Helper method to format duration
  static formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  // Helper method to format date
  static formatDate(timestamp: number): string {
    return new Date(timestamp * 1000).toLocaleString();
  }

  // Helper method to get game mode name
  static getGameModeName(gameMode: number): string {
    const gameModes: { [key: number]: string } = {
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
