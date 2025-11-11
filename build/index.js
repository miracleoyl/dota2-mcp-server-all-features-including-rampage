#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, } from '@modelcontextprotocol/sdk/types.js';
import { OpenDotaClient } from './opendota-client.js';
import * as dotenv from 'dotenv';
dotenv.config();
class Dota2McpServer {
    server;
    openDotaClient;
    heroes = [];
    constructor() {
        this.server = new Server({
            name: 'dota2-mcp',
            version: '2.0.0',
        }, {
            capabilities: {
                tools: {},
            },
        });
        // Initialize OpenDota client with optional API key
        const apiKey = process.env.OPENDOTA_API_KEY;
        this.openDotaClient = new OpenDotaClient(apiKey);
        this.setupToolHandlers();
    }
    async loadHeroes() {
        if (this.heroes.length === 0) {
            try {
                this.heroes = await this.openDotaClient.getHeroes();
            }
            catch (error) {
                console.error('Failed to load heroes:', error);
            }
        }
    }
    getHeroName(heroId) {
        const hero = this.heroes.find(h => h.id === heroId);
        return hero ? hero.localized_name : `Hero ${heroId}`;
    }
    createVisualDivider(title, emoji = '🔥') {
        const titleLine = `${emoji} ${title.toUpperCase()} ${emoji}`;
        const divider = '='.repeat(Math.max(50, titleLine.length));
        return `${titleLine}\n${divider}\n\n`;
    }
    createSectionHeader(title, emoji = '📊') {
        const headerLine = `${emoji} ${title.toUpperCase()}`;
        const divider = '─'.repeat(Math.max(30, headerLine.length));
        return `${headerLine}\n${divider}\n`;
    }
    formatPercentage(value, total) {
        if (total === 0)
            return '0%';
        const percentage = ((value / total) * 100).toFixed(1);
        return `${percentage}%`;
    }
    getProgressBar(percentage, width = 20) {
        const filled = Math.round((percentage / 100) * width);
        const empty = width - filled;
        return `[${'█'.repeat(filled)}${'░'.repeat(empty)}] ${percentage.toFixed(1)}%`;
    }
    getRankEmoji(rankTier) {
        if (!rankTier)
            return '❓';
        const rank = Math.floor(rankTier / 10);
        const rankEmojis = ['❓', '🥉', '🥈', '🥇', '💎', '🌟', '⭐', '👑', '🏆'];
        return rankEmojis[rank] || '❓';
    }
    setupToolHandlers() {
        this.server.setRequestHandler(ListToolsRequestSchema, async () => {
            return {
                tools: [
                    // Player Profile & Statistics Tools
                    {
                        name: 'get_player_profile',
                        description: 'Get comprehensive player profile with rank, stats and recent activity',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                account_id: { type: 'number', description: 'Dota 2 account ID (Steam32 format)' },
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            },
                            required: ['account_id']
                        }
                    },
                    {
                        name: 'get_player_heroes',
                        description: 'Get player\'s hero statistics and performance breakdown',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                account_id: { type: 'number', description: 'Dota 2 account ID' },
                                limit: { type: 'number', description: 'Number of heroes to show (default: 20)', default: 20 },
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            },
                            required: ['account_id']
                        }
                    },
                    {
                        name: 'get_recent_matches',
                        description: 'Get player\'s recent match history with detailed performance',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                account_id: { type: 'number', description: 'Dota 2 account ID' },
                                limit: { type: 'number', description: 'Number of matches to show (default: 10)', default: 10 },
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            },
                            required: ['account_id']
                        }
                    },
                    {
                        name: 'get_match_details',
                        description: 'Get comprehensive match analysis with all player performances',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                match_id: { type: 'number', description: 'Match ID to analyze' },
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            },
                            required: ['match_id']
                        }
                    },
                    {
                        name: 'get_player_stats',
                        description: 'Get detailed player statistics and performance metrics',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                account_id: { type: 'number', description: 'Dota 2 account ID' },
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            },
                            required: ['account_id']
                        }
                    },
                    {
                        name: 'get_player_peers',
                        description: 'Get player\'s most played with friends and teammates',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                account_id: { type: 'number', description: 'Dota 2 account ID' },
                                limit: { type: 'number', description: 'Number of peers to show (default: 15)', default: 15 },
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            },
                            required: ['account_id']
                        }
                    },
                    // Hero & Game Analysis Tools
                    {
                        name: 'get_hero_stats',
                        description: 'Get global hero statistics and meta information',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            }
                        }
                    },
                    {
                        name: 'search_players',
                        description: 'Search for players by name across the Dota 2 database',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                query: { type: 'string', description: 'Player name to search for' },
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            },
                            required: ['query']
                        }
                    },
                    // Pro Scene & Rankings Tools
                    {
                        name: 'get_pro_players',
                        description: 'Get list of professional Dota 2 players',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                limit: { type: 'number', description: 'Number of pro players to show (default: 20)', default: 20 },
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            }
                        }
                    },
                    {
                        name: 'get_pro_matches',
                        description: 'Get recent professional matches',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                limit: { type: 'number', description: 'Number of matches to show (default: 10)', default: 10 },
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            }
                        }
                    },
                    {
                        name: 'get_leaderboards',
                        description: 'Get Dota 2 leaderboards (americas, europe, se_asia, china)',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                region: { type: 'string', enum: ['americas', 'europe', 'se_asia', 'china'], description: 'Region leaderboard' },
                                limit: { type: 'number', description: 'Number of players to show (default: 20)', default: 20 },
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            },
                            required: ['region']
                        }
                    },
                    // Team Analysis Tools
                    {
                        name: 'get_teams',
                        description: 'Get professional Dota 2 teams',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                limit: { type: 'number', description: 'Number of teams to show (default: 20)', default: 20 },
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            }
                        }
                    },
                    {
                        name: 'get_team_details',
                        description: 'Get detailed information about a specific team',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                team_id: { type: 'number', description: 'Team ID' },
                                format: { type: 'string', enum: ['beautified', 'json'], default: 'beautified' }
                            },
                            required: ['team_id']
                        }
                    },
                    // Legacy rampage tool (keeping for compatibility)
                    {
                        name: 'get_rampage_data',
                        description: 'Get rampage data from recent 200 matches. Returns 0 if no rampage data found in multi_kills field. Only processes matches with actual rampage (5-kill) multi_kills data from OpenDota.',
                        inputSchema: {
                            type: 'object',
                            properties: {
                                account_id: { type: 'number', description: 'Your Dota 2 account ID (Steam32 format)' },
                                format: { type: 'string', description: 'Output format: "beautified" for formatted text or "json" for raw data (default: beautified)', enum: ['beautified', 'json'], default: 'beautified' }
                            },
                            required: ['account_id']
                        }
                    }
                ],
            };
        });
        this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
            const { name, arguments: args } = request.params;
            try {
                switch (name) {
                    case 'get_player_profile':
                        return await this.getPlayerProfile(args);
                    case 'get_player_heroes':
                        return await this.getPlayerHeroes(args);
                    case 'get_recent_matches':
                        return await this.getRecentMatches(args);
                    case 'get_match_details':
                        return await this.getMatchDetails(args);
                    case 'get_player_stats':
                        return await this.getPlayerStats(args);
                    case 'get_player_peers':
                        return await this.getPlayerPeers(args);
                    case 'get_hero_stats':
                        return await this.getHeroStats(args);
                    case 'search_players':
                        return await this.searchPlayers(args);
                    case 'get_pro_players':
                        return await this.getProPlayers(args);
                    case 'get_pro_matches':
                        return await this.getProMatches(args);
                    case 'get_leaderboards':
                        return await this.getLeaderboards(args);
                    case 'get_teams':
                        return await this.getTeams(args);
                    case 'get_team_details':
                        return await this.getTeamDetails(args);
                    case 'get_rampage_data':
                        return await this.getRampageData(args);
                    default:
                        throw new Error(`Unknown tool: ${name}`);
                }
            }
            catch (error) {
                return {
                    content: [
                        {
                            type: 'text',
                            text: `❌ Error: ${error instanceof Error ? error.message : String(error)}`,
                        },
                    ],
                };
            }
        });
    }
    async getPlayerProfile(args) {
        const { account_id, format = 'beautified' } = args;
        await this.loadHeroes();
        const [player, winLoss, recentMatches] = await Promise.all([
            this.openDotaClient.getPlayer(account_id),
            this.openDotaClient.getPlayerWinLoss(account_id),
            this.openDotaClient.getPlayerRecentMatches(account_id)
        ]);
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify({ player, winLoss, recentMatches }, null, 2) }]
            };
        }
        const totalGames = winLoss.win + winLoss.lose;
        const winRate = totalGames > 0 ? (winLoss.win / totalGames) * 100 : 0;
        const rankEmoji = this.getRankEmoji(player.rank_tier);
        const rankName = OpenDotaClient.getRankName(player.rank_tier);
        let output = this.createVisualDivider('PLAYER PROFILE', '👤');
        output += this.createSectionHeader('BASIC INFO', '📋');
        output += `🎮 **${player.personaname || player.name || 'Anonymous'}**\n`;
        output += `🆔 Account ID: ${account_id}\n`;
        output += `🔗 Steam: ${player.profileurl || 'Not available'}\n`;
        if (player.loccountrycode)
            output += `🌍 Country: ${player.loccountrycode.toUpperCase()}\n`;
        if (player.last_login)
            output += `⏰ Last Login: ${OpenDotaClient.formatDate(Number(player.last_login))}\n`;
        output += `\n`;
        output += this.createSectionHeader('RANK & MMR', '🏆');
        output += `${rankEmoji} **${rankName}**\n`;
        if (player.leaderboard_rank)
            output += `🥇 Leaderboard Rank: #${player.leaderboard_rank}\n`;
        if (player.solo_competitive_rank)
            output += `⚔️ Solo MMR: ${player.solo_competitive_rank}\n`;
        if (player.competitive_rank)
            output += `👥 Party MMR: ${player.competitive_rank}\n`;
        output += `\n`;
        output += this.createSectionHeader('MATCH STATISTICS', '📊');
        output += `🎯 Total Games: ${totalGames.toLocaleString()}\n`;
        output += `✅ Wins: ${winLoss.win.toLocaleString()}\n`;
        output += `❌ Losses: ${winLoss.lose.toLocaleString()}\n`;
        output += `📈 Win Rate: ${this.getProgressBar(winRate)}\n`;
        output += `\n`;
        if (recentMatches.length > 0) {
            output += this.createSectionHeader('RECENT ACTIVITY', '🕐');
            const recentWins = recentMatches.slice(0, 10).filter(m => (m.player_slot < 128 && m.radiant_win) || (m.player_slot >= 128 && !m.radiant_win)).length;
            output += `📅 Last 10 Games: ${recentWins}W - ${10 - recentWins}L\n`;
            output += `🎮 Last Match: ${OpenDotaClient.formatDate(recentMatches[0].start_time)}\n`;
            output += `🦸 Last Hero: ${this.getHeroName(recentMatches[0].hero_id)}\n`;
        }
        if (player.is_pro) {
            output += `\n🌟 **PROFESSIONAL PLAYER** 🌟\n`;
            if (player.team_name)
                output += `🏢 Team: ${player.team_name} (${player.team_tag})\n`;
        }
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async getPlayerHeroes(args) {
        const { account_id, limit = 20, format = 'beautified' } = args;
        await this.loadHeroes();
        const heroStats = await this.openDotaClient.getPlayerHeroes(account_id);
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify(heroStats.slice(0, limit), null, 2) }]
            };
        }
        const topHeroes = heroStats
            .filter(h => h.games > 0)
            .sort((a, b) => b.games - a.games)
            .slice(0, limit);
        let output = this.createVisualDivider('HERO PERFORMANCE', '🦸');
        if (topHeroes.length === 0) {
            output += '❌ No hero data available for this player.\n';
            return {
                content: [{ type: 'text', text: output }]
            };
        }
        output += this.createSectionHeader('TOP HEROES BY GAMES PLAYED', '🎮');
        output += `📊 Showing top ${Math.min(limit, topHeroes.length)} heroes\n\n`;
        topHeroes.forEach((hero, index) => {
            const heroName = this.getHeroName(hero.hero_id);
            const winRate = hero.games > 0 ? (hero.win / hero.games) * 100 : 0;
            const lastPlayed = new Date(hero.last_played * 1000).toLocaleDateString();
            output += `${index + 1}. 🦸 **${heroName}**\n`;
            output += `   🎮 Games: ${hero.games} | ✅ Wins: ${hero.win} | ❌ Losses: ${hero.games - hero.win}\n`;
            output += `   📈 Win Rate: ${this.getProgressBar(winRate)}\n`;
            output += `   📅 Last Played: ${lastPlayed}\n`;
            if (hero.with_games > 0) {
                const withWinRate = (hero.with_win / hero.with_games) * 100;
                output += `   👥 With Team: ${hero.with_games} games, ${withWinRate.toFixed(1)}% WR\n`;
            }
            if (hero.against_games > 0) {
                const againstWinRate = (hero.against_win / hero.against_games) * 100;
                output += `   ⚔️ Against: ${hero.against_games} games, ${againstWinRate.toFixed(1)}% WR\n`;
            }
            output += `\n`;
        });
        // Summary statistics
        const totalGames = topHeroes.reduce((sum, hero) => sum + hero.games, 0);
        const totalWins = topHeroes.reduce((sum, hero) => sum + hero.win, 0);
        const overallWinRate = totalGames > 0 ? (totalWins / totalGames) * 100 : 0;
        output += this.createSectionHeader('SUMMARY', '📋');
        output += `🎯 Total Games (Top ${topHeroes.length}): ${totalGames}\n`;
        output += `📈 Overall Win Rate: ${this.getProgressBar(overallWinRate)}\n`;
        output += `🏆 Best Hero: ${this.getHeroName(topHeroes[0].hero_id)} (${topHeroes[0].games} games)\n`;
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async getRecentMatches(args) {
        const { account_id, limit = 10, format = 'beautified' } = args;
        await this.loadHeroes();
        const matches = await this.openDotaClient.getPlayerRecentMatches(account_id);
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify(matches.slice(0, limit), null, 2) }]
            };
        }
        const recentMatches = matches.slice(0, limit);
        let output = this.createVisualDivider('RECENT MATCHES', '⚔️');
        if (recentMatches.length === 0) {
            output += '❌ No recent matches found for this player.\n';
            return {
                content: [{ type: 'text', text: output }]
            };
        }
        output += this.createSectionHeader(`LAST ${recentMatches.length} GAMES`, '🎮');
        recentMatches.forEach((match, index) => {
            const isWin = (match.player_slot < 128 && match.radiant_win) || (match.player_slot >= 128 && !match.radiant_win);
            const winEmoji = isWin ? '✅' : '❌';
            const resultText = isWin ? 'VICTORY' : 'DEFEAT';
            const heroName = this.getHeroName(match.hero_id);
            const gameMode = OpenDotaClient.getGameModeName(match.game_mode);
            const duration = OpenDotaClient.formatDuration(match.duration);
            const date = OpenDotaClient.formatDate(match.start_time);
            const kda = `${match.kills}/${match.deaths}/${match.assists}`;
            const kdaRatio = match.deaths > 0 ? ((match.kills + match.assists) / match.deaths).toFixed(2) : '∞';
            output += `${index + 1}. ${winEmoji} **${resultText}** - ${heroName}\n`;
            output += `   🎮 Match ID: ${match.match_id} | ⏱️ ${duration} | 🎯 ${gameMode}\n`;
            output += `   💀 KDA: ${kda} (${kdaRatio} ratio)\n`;
            output += `   📅 ${date}\n`;
            if (match.skill) {
                const skillLevel = match.skill === 1 ? 'Normal' : match.skill === 2 ? 'High' : 'Very High';
                output += `   🏆 Skill: ${skillLevel}`;
                if (match.average_rank)
                    output += ` | 📊 Avg Rank: ${match.average_rank}`;
                output += `\n`;
            }
            output += `   🔗 Dotabuff: https://www.dotabuff.com/matches/${match.match_id}\n\n`;
        });
        // Recent performance summary
        const wins = recentMatches.filter(m => (m.player_slot < 128 && m.radiant_win) || (m.player_slot >= 128 && !m.radiant_win)).length;
        const winRate = (wins / recentMatches.length) * 100;
        output += this.createSectionHeader('RECENT PERFORMANCE', '📊');
        output += `🎯 Record: ${wins}W - ${recentMatches.length - wins}L\n`;
        output += `📈 Win Rate: ${this.getProgressBar(winRate)}\n`;
        const avgKills = recentMatches.reduce((sum, m) => sum + m.kills, 0) / recentMatches.length;
        const avgDeaths = recentMatches.reduce((sum, m) => sum + m.deaths, 0) / recentMatches.length;
        const avgAssists = recentMatches.reduce((sum, m) => sum + m.assists, 0) / recentMatches.length;
        output += `💀 Avg KDA: ${avgKills.toFixed(1)}/${avgDeaths.toFixed(1)}/${avgAssists.toFixed(1)}\n`;
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async getMatchDetails(args) {
        const { match_id, format = 'beautified' } = args;
        await this.loadHeroes();
        const match = await this.openDotaClient.getMatch(match_id);
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify(match, null, 2) }]
            };
        }
        const duration = OpenDotaClient.formatDuration(match.duration);
        const date = OpenDotaClient.formatDate(match.start_time);
        const gameMode = OpenDotaClient.getGameModeName(match.game_mode);
        const winningTeam = match.radiant_win ? 'Radiant' : 'Dire';
        const winEmoji = match.radiant_win ? '🌅' : '🌙';
        let output = this.createVisualDivider('MATCH ANALYSIS', '⚔️');
        output += this.createSectionHeader('MATCH INFO', '📋');
        output += `🎮 Match ID: ${match_id}\n`;
        output += `📅 Date: ${date}\n`;
        output += `⏱️ Duration: ${duration}\n`;
        output += `🎯 Mode: ${gameMode}\n`;
        output += `${winEmoji} Winner: ${winningTeam}\n`;
        output += `📊 Score: Radiant ${match.radiant_score} - ${match.dire_score} Dire\n\n`;
        // Radiant team
        output += this.createSectionHeader('🌅 RADIANT TEAM', '');
        const radiantPlayers = match.players.filter(p => p.player_slot < 128);
        radiantPlayers.forEach((player, index) => {
            const heroName = this.getHeroName(player.hero_id);
            const kda = `${player.kills}/${player.deaths}/${player.assists}`;
            const kdaRatio = player.deaths > 0 ? ((player.kills + player.assists) / player.deaths).toFixed(2) : '∞';
            const playerName = player.personaname || player.name || `Player ${index + 1}`;
            output += `${index + 1}. 🦸 ${heroName} - ${playerName}\n`;
            output += `   💀 KDA: ${kda} (${kdaRatio})\n`;
            if (player.multi_kills && Object.keys(player.multi_kills).length > 0) {
                output += `   🔥 Multi-kills: `;
                Object.entries(player.multi_kills).forEach(([kills, count]) => {
                    if (count > 0) {
                        const killType = kills === '2' ? 'Double' : kills === '3' ? 'Triple' :
                            kills === '4' ? 'Ultra' : kills === '5' ? 'RAMPAGE' : `${kills}-kill`;
                        output += `${killType}(${count}) `;
                    }
                });
                output += `\n`;
            }
            output += `\n`;
        });
        // Dire team
        output += this.createSectionHeader('🌙 DIRE TEAM', '');
        const direPlayers = match.players.filter(p => p.player_slot >= 128);
        direPlayers.forEach((player, index) => {
            const heroName = this.getHeroName(player.hero_id);
            const kda = `${player.kills}/${player.deaths}/${player.assists}`;
            const kdaRatio = player.deaths > 0 ? ((player.kills + player.assists) / player.deaths).toFixed(2) : '∞';
            const playerName = player.personaname || player.name || `Player ${index + 1}`;
            output += `${index + 1}. 🦸 ${heroName} - ${playerName}\n`;
            output += `   💀 KDA: ${kda} (${kdaRatio})\n`;
            if (player.multi_kills && Object.keys(player.multi_kills).length > 0) {
                output += `   🔥 Multi-kills: `;
                Object.entries(player.multi_kills).forEach(([kills, count]) => {
                    if (count > 0) {
                        const killType = kills === '2' ? 'Double' : kills === '3' ? 'Triple' :
                            kills === '4' ? 'Ultra' : kills === '5' ? 'RAMPAGE' : `${kills}-kill`;
                        output += `${killType}(${count}) `;
                    }
                });
                output += `\n`;
            }
            output += `\n`;
        });
        // Match summary
        const totalKills = match.players.reduce((sum, p) => sum + p.kills, 0);
        const avgGameLength = match.duration / 60; // in minutes
        const killsPerMinute = totalKills / avgGameLength;
        output += this.createSectionHeader('MATCH SUMMARY', '📊');
        output += `💀 Total Kills: ${totalKills}\n`;
        output += `⚡ Kills/Min: ${killsPerMinute.toFixed(2)}\n`;
        output += `🎯 Game Pace: ${avgGameLength > 40 ? 'Late Game' : avgGameLength > 25 ? 'Mid Game' : 'Early Game'}\n`;
        output += `🔗 Dotabuff: https://www.dotabuff.com/matches/${match_id}\n`;
        output += `🔗 OpenDota: https://www.opendota.com/matches/${match_id}\n`;
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async getPlayerStats(args) {
        const { account_id, format = 'beautified' } = args;
        const [player, totals, winLoss] = await Promise.all([
            this.openDotaClient.getPlayer(account_id),
            this.openDotaClient.getPlayerTotals(account_id),
            this.openDotaClient.getPlayerWinLoss(account_id)
        ]);
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify({ player, totals, winLoss }, null, 2) }]
            };
        }
        let output = this.createVisualDivider('PLAYER STATISTICS', '📊');
        const totalGames = winLoss.win + winLoss.lose;
        const winRate = totalGames > 0 ? (winLoss.win / totalGames) * 100 : 0;
        output += this.createSectionHeader('OVERALL STATS', '🎯');
        output += `📈 Win Rate: ${this.getProgressBar(winRate)}\n`;
        output += `🎮 Total Games: ${totalGames.toLocaleString()}\n`;
        output += `✅ Wins: ${winLoss.win.toLocaleString()}\n`;
        output += `❌ Losses: ${winLoss.lose.toLocaleString()}\n\n`;
        if (totals && totals.length > 0) {
            output += this.createSectionHeader('PERFORMANCE TOTALS', '💫');
            const importantStats = ['kills', 'deaths', 'assists', 'gold_per_min', 'xp_per_min', 'last_hits'];
            importantStats.forEach(stat => {
                const statData = totals.find(t => t.field === stat);
                if (statData && statData.n > 0) {
                    const avg = (statData.sum / statData.n).toFixed(1);
                    const displayName = stat.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                    output += `📊 Avg ${displayName}: ${avg}\n`;
                }
            });
        }
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async getPlayerPeers(args) {
        const { account_id, limit = 15, format = 'beautified' } = args;
        const peers = await this.openDotaClient.getPlayerPeers(account_id);
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify(peers.slice(0, limit), null, 2) }]
            };
        }
        const topPeers = peers.slice(0, limit);
        let output = this.createVisualDivider('FREQUENT TEAMMATES', '👥');
        if (topPeers.length === 0) {
            output += '❌ No peer data available for this player.\n';
            return {
                content: [{ type: 'text', text: output }]
            };
        }
        output += this.createSectionHeader('TOP TEAMMATES', '🤝');
        output += `📊 Showing top ${Math.min(limit, topPeers.length)} teammates\n\n`;
        topPeers.forEach((peer, index) => {
            const playerName = peer.personaname || peer.name || `Player ${peer.account_id}`;
            const withWinRate = peer.with_games > 0 ? (peer.with_win / peer.with_games) * 100 : 0;
            const lastPlayed = new Date(peer.last_played * 1000).toLocaleDateString();
            output += `${index + 1}. 👤 **${playerName}**\n`;
            output += `   🆔 ID: ${peer.account_id}\n`;
            output += `   🎮 Games Together: ${peer.with_games}\n`;
            output += `   📈 Win Rate Together: ${this.getProgressBar(withWinRate)}\n`;
            output += `   📅 Last Played: ${lastPlayed}\n`;
            if (peer.against_games > 0) {
                const againstWinRate = (peer.against_win / peer.against_games) * 100;
                output += `   ⚔️ Games Against: ${peer.against_games} (${againstWinRate.toFixed(1)}% WR)\n`;
            }
            output += `\n`;
        });
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async getHeroStats(args) {
        const { format = 'beautified' } = args;
        await this.loadHeroes();
        const heroStats = await this.openDotaClient.getHeroStats();
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify(heroStats.slice(0, 20), null, 2) }]
            };
        }
        const topHeroes = heroStats
            .sort((a, b) => b.pro_pick - a.pro_pick)
            .slice(0, 20);
        let output = this.createVisualDivider('GLOBAL HERO META', '🌍');
        output += this.createSectionHeader('TOP META HEROES', '👑');
        output += `📊 Most picked heroes in professional matches\n\n`;
        topHeroes.forEach((hero, index) => {
            const heroData = this.heroes.find(h => h.id === hero.id);
            const heroName = heroData ? heroData.localized_name : `Hero ${hero.id}`;
            const pickRate = hero.pro_pick || 0;
            const winRate = hero.pro_pick > 0 ? ((hero.pro_win || 0) / hero.pro_pick) * 100 : 0;
            output += `${index + 1}. 🦸 **${heroName}**\n`;
            output += `   📊 Pro Picks: ${pickRate}\n`;
            output += `   📈 Pro Win Rate: ${this.getProgressBar(winRate)}\n`;
            if (heroData) {
                output += `   🎭 Role: ${heroData.roles.join(', ')}\n`;
                output += `   ⚡ Attribute: ${heroData.primary_attr.toUpperCase()}\n`;
            }
            output += `\n`;
        });
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async searchPlayers(args) {
        const { query, format = 'beautified' } = args;
        const results = await this.openDotaClient.searchPlayers(query);
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify(results, null, 2) }]
            };
        }
        let output = this.createVisualDivider('PLAYER SEARCH', '🔍');
        if (results.length === 0) {
            output += `❌ No players found matching "${query}"\n`;
            return {
                content: [{ type: 'text', text: output }]
            };
        }
        output += this.createSectionHeader(`SEARCH RESULTS FOR "${query}"`, '👥');
        output += `📊 Found ${results.length} player(s)\n\n`;
        results.slice(0, 10).forEach((player, index) => {
            output += `${index + 1}. 👤 **${player.personaname || 'Anonymous'}**\n`;
            output += `   🆔 Account ID: ${player.account_id}\n`;
            if (player.last_match_time) {
                output += `   📅 Last Match: ${OpenDotaClient.formatDate(Number(player.last_match_time))}\n`;
            }
            output += `   🔗 Profile: https://www.opendota.com/players/${player.account_id}\n\n`;
        });
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async getProPlayers(args) {
        const { limit = 20, format = 'beautified' } = args;
        const proPlayers = await this.openDotaClient.getProPlayers();
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify(proPlayers.slice(0, limit), null, 2) }]
            };
        }
        const activePlayers = proPlayers
            .filter(p => p.name && !p.is_locked)
            .slice(0, limit);
        let output = this.createVisualDivider('PROFESSIONAL PLAYERS', '🌟');
        output += this.createSectionHeader('ACTIVE PRO PLAYERS', '👑');
        output += `📊 Showing ${Math.min(limit, activePlayers.length)} professional players\n\n`;
        activePlayers.forEach((player, index) => {
            output += `${index + 1}. 🌟 **${player.name}**\n`;
            output += `   🆔 Account ID: ${player.account_id}\n`;
            if (player.team_name) {
                output += `   🏢 Team: ${player.team_name}`;
                if (player.team_tag)
                    output += ` (${player.team_tag})`;
                output += `\n`;
            }
            if (player.country_code) {
                output += `   🌍 Country: ${player.country_code.toUpperCase()}\n`;
            }
            output += `   🔗 Profile: https://www.opendota.com/players/${player.account_id}\n\n`;
        });
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async getProMatches(args) {
        const { limit = 10, format = 'beautified' } = args;
        const proMatches = await this.openDotaClient.getProMatches();
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify(proMatches.slice(0, limit), null, 2) }]
            };
        }
        const recentMatches = proMatches.slice(0, limit);
        let output = this.createVisualDivider('PROFESSIONAL MATCHES', '🏆');
        output += this.createSectionHeader('RECENT PRO MATCHES', '⚔️');
        output += `📊 Showing latest ${Math.min(limit, recentMatches.length)} professional matches\n\n`;
        recentMatches.forEach((match, index) => {
            const date = OpenDotaClient.formatDate(match.start_time);
            const duration = OpenDotaClient.formatDuration(match.duration);
            const winnerName = match.radiant_win ? (match.radiant_name || 'Radiant') : (match.dire_name || 'Dire');
            output += `${index + 1}. 🏆 **${match.league_name || 'Professional Match'}**\n`;
            output += `   🎮 Match ID: ${match.match_id}\n`;
            output += `   📅 Date: ${date} | ⏱️ Duration: ${duration}\n`;
            output += `   🌅 Radiant: ${match.radiant_name || 'Team 1'}\n`;
            output += `   🌙 Dire: ${match.dire_name || 'Team 2'}\n`;
            output += `   🏆 Winner: ${winnerName}\n`;
            output += `   🔗 OpenDota: https://www.opendota.com/matches/${match.match_id}\n\n`;
        });
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async getLeaderboards(args) {
        const { region, limit = 20, format = 'beautified' } = args;
        const leaderboard = await this.openDotaClient.getLeaderboards(region);
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify(leaderboard.slice(0, limit), null, 2) }]
            };
        }
        const topPlayers = leaderboard.slice(0, limit);
        let output = this.createVisualDivider(`${region.replace('_', ' ').toUpperCase()} LEADERBOARD`, '🏆');
        output += this.createSectionHeader(`TOP ${limit} PLAYERS`, '👑');
        output += `📊 Regional leaderboard for ${region}\n\n`;
        topPlayers.forEach((player, index) => {
            const rank = index + 1;
            const rankEmoji = rank <= 3 ? ['🥇', '🥈', '🥉'][rank - 1] : '🏆';
            output += `${rankEmoji} **#${rank} ${player.name || 'Anonymous'}**\n`;
            output += `   🆔 Account ID: ${player.account_id}\n`;
            if (player.team_name) {
                output += `   🏢 Team: ${player.team_name}\n`;
            }
            if (player.country_code) {
                output += `   🌍 Country: ${player.country_code.toUpperCase()}\n`;
            }
            output += `   🔗 Profile: https://www.opendota.com/players/${player.account_id}\n\n`;
        });
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async getTeams(args) {
        const { limit = 20, format = 'beautified' } = args;
        const teams = await this.openDotaClient.getTeams();
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify(teams.slice(0, limit), null, 2) }]
            };
        }
        const activeTeams = teams
            .filter(t => t.name && t.rating > 0)
            .sort((a, b) => b.rating - a.rating)
            .slice(0, limit);
        let output = this.createVisualDivider('PROFESSIONAL TEAMS', '🏢');
        output += this.createSectionHeader('TOP RATED TEAMS', '🏆');
        output += `📊 Showing top ${Math.min(limit, activeTeams.length)} teams by rating\n\n`;
        activeTeams.forEach((team, index) => {
            output += `${index + 1}. 🏢 **${team.name}**\n`;
            if (team.tag)
                output += `   🏷️ Tag: ${team.tag}\n`;
            output += `   🆔 Team ID: ${team.team_id}\n`;
            output += `   ⭐ Rating: ${team.rating}\n`;
            output += `   🏆 Wins: ${team.wins} | ❌ Losses: ${team.losses}\n`;
            if (team.last_match_time) {
                output += `   📅 Last Match: ${OpenDotaClient.formatDate(team.last_match_time)}\n`;
            }
            output += `   🔗 Profile: https://www.opendota.com/teams/${team.team_id}\n\n`;
        });
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async getTeamDetails(args) {
        const { team_id, format = 'beautified' } = args;
        const [team, players, matches] = await Promise.all([
            this.openDotaClient.getTeam(team_id),
            this.openDotaClient.getTeamPlayers(team_id),
            this.openDotaClient.getTeamMatches(team_id)
        ]);
        if (format === 'json') {
            return {
                content: [{ type: 'text', text: JSON.stringify({ team, players, matches: matches.slice(0, 10) }, null, 2) }]
            };
        }
        let output = this.createVisualDivider('TEAM DETAILS', '🏢');
        output += this.createSectionHeader('TEAM INFO', '📋');
        output += `🏢 **${team.name || 'Unknown Team'}**\n`;
        if (team.tag)
            output += `🏷️ Tag: ${team.tag}\n`;
        output += `🆔 Team ID: ${team_id}\n`;
        output += `⭐ Rating: ${team.rating || 'N/A'}\n`;
        output += `🏆 Wins: ${team.wins || 0} | ❌ Losses: ${team.losses || 0}\n`;
        if (team.last_match_time) {
            output += `📅 Last Match: ${OpenDotaClient.formatDate(team.last_match_time)}\n`;
        }
        output += `\n`;
        if (players && players.length > 0) {
            output += this.createSectionHeader('TEAM ROSTER', '👥');
            players.slice(0, 10).forEach((player, index) => {
                output += `${index + 1}. 👤 ${player.name || 'Player'}\n`;
                output += `   🆔 Account ID: ${player.account_id}\n`;
                output += `   🎮 Games: ${player.games_played || 0}\n`;
                if (player.wins !== undefined) {
                    const winRate = player.games_played > 0 ? (player.wins / player.games_played) * 100 : 0;
                    output += `   📈 Win Rate: ${winRate.toFixed(1)}%\n`;
                }
                output += `\n`;
            });
        }
        if (matches && matches.length > 0) {
            output += this.createSectionHeader('RECENT MATCHES', '⚔️');
            matches.slice(0, 5).forEach((match, index) => {
                const date = OpenDotaClient.formatDate(match.start_time);
                const duration = OpenDotaClient.formatDuration(match.duration);
                const result = match.radiant_win === match.radiant ? '✅ WIN' : '❌ LOSS';
                output += `${index + 1}. ${result}\n`;
                output += `   🎮 Match ID: ${match.match_id}\n`;
                output += `   📅 ${date} | ⏱️ ${duration}\n`;
                output += `   🔗 Details: https://www.opendota.com/matches/${match.match_id}\n\n`;
            });
        }
        return {
            content: [{ type: 'text', text: output }]
        };
    }
    async getRampageData(args) {
        const { account_id, format = 'beautified' } = args;
        await this.loadHeroes();
        // Get recent 200 matches to increase chance of finding rampage data
        const matches = await this.openDotaClient.getPlayerMatches(account_id, {
            limit: 200,
        });
        const rampageMatches = [];
        let processedMatches = 0;
        const maxMatchesToProcess = 200; // Limit to avoid token issues
        // Process matches in smaller batches to avoid API rate limiting
        for (let i = 0; i < matches.length && i < maxMatchesToProcess; i++) {
            const match = matches[i];
            processedMatches++;
            try {
                // Add delay between requests to avoid rate limiting
                if (i > 0 && i % 10 === 0) {
                    await new Promise(resolve => setTimeout(resolve, 1000));
                }
                // Get detailed match data to check multi_kills field
                const matchDetail = await this.openDotaClient.getMatch(match.match_id);
                // Find the player in the match
                const playerData = matchDetail.players.find(p => p.account_id === account_id);
                // Check if multi_kills data exists
                if (playerData && playerData.multi_kills && Object.keys(playerData.multi_kills).length > 0) {
                    // Check for rampage (5-kill) data specifically
                    const rampageCount = playerData.multi_kills['5'] || 0;
                    if (rampageCount > 0) {
                        const matchData = {
                            match_id: match.match_id,
                            hero_id: match.hero_id,
                            hero_name: this.getHeroName(match.hero_id),
                            date: OpenDotaClient.formatDate(match.start_time),
                            duration: match.duration,
                            kills: match.kills,
                            deaths: match.deaths,
                            assists: match.assists,
                            rampages: rampageCount,
                            multi_kills: playerData.multi_kills,
                        };
                        rampageMatches.push(matchData);
                    }
                }
            }
            catch (error) {
                // Skip this match if we can't get detailed data (to avoid breaking the process)
                console.warn(`Could not get detailed data for match ${match.match_id}:`, error);
                continue;
            }
        }
        // Sort by most recent first
        rampageMatches.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        const result = {
            rampage_count: rampageMatches.length,
            rampage_matches: rampageMatches,
            searched_matches: processedMatches,
            note: rampageMatches.length === 0 ?
                `No rampage data found in recent ${processedMatches} matches` :
                `Found ${rampageMatches.length} matches with rampage data`
        };
        const outputText = format === 'beautified' ?
            this.formatRampageResult(result) :
            JSON.stringify(result, null, 2);
        return {
            content: [
                {
                    type: 'text',
                    text: outputText,
                },
            ],
        };
    }
    formatRampageResult(result) {
        let output = `🔥 RAMPAGE DATA ANALYSIS\n`;
        output += `${'='.repeat(50)}\n\n`;
        output += `📊 SEARCH RESULTS\n`;
        output += `${'─'.repeat(20)}\n`;
        output += `🔍 Matches searched: ${result.searched_matches}\n`;
        output += `🔥 Rampage matches found: ${result.rampage_count}\n\n`;
        if (result.rampage_count === 0) {
            output += `❌ NO RAMPAGE DATA FOUND\n`;
            output += `${'─'.repeat(25)}\n`;
            output += `• No matches with multi_kills data containing rampages (5-kills)\n`;
            output += `• Searched recent ${result.searched_matches} matches\n`;
            output += `• Return value: 0 (as requested)\n\n`;
            output += `💡 Note: This means no rampage data exists in the multi_kills field\n`;
            return output;
        }
        output += `🎯 CONFIRMED RAMPAGE MATCHES\n`;
        output += `${'─'.repeat(30)}\n`;
        result.rampage_matches.forEach((match, index) => {
            output += `\n${index + 1}. 🦸 ${match.hero_name} - ${match.date}\n`;
            output += `   🎮 Match ID: ${match.match_id}\n`;
            output += `   ⏱️  Duration: ${OpenDotaClient.formatDuration(match.duration)}\n`;
            output += `   💀 KDA: ${match.kills}/${match.deaths}/${match.assists}\n`;
            output += `   🔥 Rampages: ${match.rampages}\n`;
            if (match.multi_kills && Object.keys(match.multi_kills).length > 0) {
                output += `   📊 Multi-kills: `;
                Object.entries(match.multi_kills).forEach(([kills, count]) => {
                    if (count > 0) {
                        const killType = kills === '2' ? 'Double' : kills === '3' ? 'Triple' :
                            kills === '4' ? 'Ultra' : kills === '5' ? 'RAMPAGE' : `${kills}-kill`;
                        output += `${killType}(${count}) `;
                    }
                });
                output += `\n`;
            }
            output += `   🔗 Verify: https://www.dotabuff.com/matches/${match.match_id}\n`;
        });
        return output;
    }
    async run() {
        const transport = new StdioServerTransport();
        await this.server.connect(transport);
        console.error('Dota 2 MCP server running on stdio');
    }
}
const server = new Dota2McpServer();
server.run().catch(console.error);
//# sourceMappingURL=index.js.map