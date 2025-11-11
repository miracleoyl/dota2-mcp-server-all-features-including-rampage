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
export declare class OpenDotaClient {
    private client;
    private baseURL;
    constructor(apiKey?: string);
    getPlayer(accountId: number): Promise<Player>;
    getPlayerMatches(accountId: number, options?: {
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
    }): Promise<PlayerMatch[]>;
    getPlayerPeers(accountId: number, options?: {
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
    }): Promise<PlayerPeer[]>;
    getMatch(matchId: number): Promise<MatchDetail>;
    getHeroes(): Promise<Hero[]>;
    getPlayerRecentMatches(accountId: number): Promise<PlayerMatch[]>;
    getPlayerWinLoss(accountId: number): Promise<PlayerWinLoss>;
    getPlayerHeroes(accountId: number): Promise<HeroStats[]>;
    getPlayerTotals(accountId: number): Promise<PlayerTotals[]>;
    getPlayerCounts(accountId: number): Promise<any>;
    getPlayerHistograms(accountId: number, field: string): Promise<any[]>;
    getPlayerRankings(accountId: number): Promise<any[]>;
    getProPlayers(): Promise<any[]>;
    getProMatches(): Promise<any[]>;
    getLeaderboards(leaderboard: string): Promise<any[]>;
    getHeroStats(): Promise<any[]>;
    getTeams(): Promise<any[]>;
    getTeam(teamId: number): Promise<any>;
    getTeamMatches(teamId: number): Promise<any[]>;
    getTeamPlayers(teamId: number): Promise<any[]>;
    getTeamHeroes(teamId: number): Promise<any[]>;
    searchPlayers(query: string): Promise<any[]>;
    getDistributions(): Promise<any>;
    static steam64ToAccountId(steam64: string): number;
    static accountIdToSteam64(accountId: number): string;
    static getRankName(rankTier?: number): string;
    static formatDuration(seconds: number): string;
    static formatDate(timestamp: number): string;
    static getGameModeName(gameMode: number): string;
}
//# sourceMappingURL=opendota-client.d.ts.map