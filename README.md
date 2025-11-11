# Dota 2 MCP Server v2.0

A comprehensive Model Context Protocol (MCP) server that provides extensive Dota 2 data analysis using the OpenDota API. Now with 14 powerful tools covering everything from player profiles to professional esports analysis.

## 🌟 Features

### Player Analysis
- **Comprehensive Player Profiles** - Detailed stats, ranks, and recent activity
- **Hero Performance Tracking** - Win rates, games played, and performance metrics
- **Match History Analysis** - Recent matches with KDA, game modes, and trends
- **Statistical Breakdowns** - Performance totals, averages, and detailed metrics
- **Teammate Analysis** - Most played with friends and collaboration stats

### Match & Game Analysis
- **🔥 RAMPAGE DETECTION** - Advanced rampage tracking from 200+ recent matches with multi-kill analysis
- **Detailed Match Breakdowns** - Complete match analysis with all player performances
- **Multi-kill Tracking** - Comprehensive multi-kill statistics and tracking
- **Game Mode Support** - All Dota 2 game modes with proper formatting
- **Performance Visualization** - Progress bars, emoji indicators, and visual formatting

### Professional Esports
- **Pro Player Directory** - Active professional players with team information
- **Professional Matches** - Recent pro matches with team details
- **Regional Leaderboards** - Top players by region (Americas, Europe, SEA, China)
- **Team Analysis** - Professional teams with ratings, rosters, and match history
- **Hero Meta Analysis** - Global hero statistics and professional pick rates

### Search & Discovery
- **Player Search** - Find players by name across the Dota 2 database
- **Hero Statistics** - Global hero performance and meta trends

## 🚀 Quick Start

### Installation

```bash
# Clone or download the MCP server
cd dota2-mcp

# Install dependencies
npm install

# Build the server
npm run build
```

### MCP Configuration

Add to your MCP client settings (e.g., Cline's `cline_mcp_settings.json`):

```json
{
  "mcpServers": {
    "dota2-mcp": {
      "autoApprove": [
        "get_player_profile",
        "get_player_heroes", 
        "get_recent_matches",
        "get_match_details",
        "get_player_stats",
        "get_player_peers",
        "get_hero_stats",
        "search_players",
        "get_pro_players",
        "get_pro_matches",
        "get_leaderboards",
        "get_teams",
        "get_team_details",
        "get_rampage_data"
      ],
      "disabled": false,
      "timeout": 300,
      "type": "stdio",
      "command": "node",
      "args": ["/path/to/dota2-mcp/build/index.js"],
      "cwd": "/path/to/dota2-mcp",
      "env": {}
    }
  }
}
```

### Optional: OpenDota API Key

For higher rate limits and better performance:

1. Copy `.env.example` to `.env`
2. Get your API key from [OpenDota](https://www.opendota.com/api-keys)
3. Add to `.env`: `OPENDOTA_API_KEY=your_api_key_here`

## 📊 Available Tools

### Player Profile & Statistics

#### `get_player_profile`
Get comprehensive player overview with rank, stats, and recent activity.

**Parameters:**
- `account_id` (number, required): Steam32 account ID
- `format` (string, optional): "beautified" | "json"

**Example Output:**
```
👤 PLAYER PROFILE 👤
====================

📋 BASIC INFO
─────────────
🎮 **PlayerName**
🆔 Account ID: 12345678
🔗 Steam: https://steamcommunity.com/profiles/...
🌍 Country: US
⏰ Last Login: 11/11/2025, 10:30:00 PM

🏆 RANK & MMR
─────────────
🏆 **Divine II**
🥇 Leaderboard Rank: #1,234
⚔️ Solo MMR: 5,200
👥 Party MMR: 4,800

📊 MATCH STATISTICS
───────────────────
🎯 Total Games: 2,543
✅ Wins: 1,432
❌ Losses: 1,111
📈 Win Rate: [████████████░░░░░░░░] 56.3%
```

#### `get_player_heroes`
Analyze player's hero performance and preferences.

**Parameters:**
- `account_id` (number, required): Steam32 account ID
- `limit` (number, optional): Number of heroes to show (default: 20)
- `format` (string, optional): "beautified" | "json"

#### `get_player_stats`
Detailed statistical analysis of player performance.

**Parameters:**
- `account_id` (number, required): Steam32 account ID
- `format` (string, optional): "beautified" | "json"

#### `get_player_peers`
Most played with teammates and collaboration analysis.

**Parameters:**
- `account_id` (number, required): Steam32 account ID
- `limit` (number, optional): Number of teammates to show (default: 15)
- `format` (string, optional): "beautified" | "json"

### Match Analysis

#### `get_recent_matches`
Recent match history with detailed performance metrics.

**Parameters:**
- `account_id` (number, required): Steam32 account ID
- `limit` (number, optional): Number of matches to show (default: 10)
- `format` (string, optional): "beautified" | "json"

#### `get_match_details`
Comprehensive match analysis with all player performances.

**Parameters:**
- `match_id` (number, required): Match ID to analyze
- `format` (string, optional): "beautified" | "json"

**Example Output:**
```
⚔️ MATCH ANALYSIS ⚔️
=====================

📋 MATCH INFO
─────────────
🎮 Match ID: 7123456789
📅 Date: 11/11/2025, 8:30:00 PM
⏱️ Duration: 45:32
🎯 Mode: All Pick
🌅 Winner: Radiant
📊 Score: Radiant 42 - 28 Dire

🌅 RADIANT TEAM
───────────────
1. 🦸 Pudge - PlayerName
   💀 KDA: 15/3/18 (11.00)
   🔥 Multi-kills: Double(2) Triple(1) RAMPAGE(1)
```

### Professional Esports

#### `get_pro_players`
Directory of active professional players.

**Parameters:**
- `limit` (number, optional): Number of players to show (default: 20)
- `format` (string, optional): "beautified" | "json"

#### `get_pro_matches`
Recent professional matches with team details.

**Parameters:**
- `limit` (number, optional): Number of matches to show (default: 10)
- `format` (string, optional): "beautified" | "json"

#### `get_leaderboards`
Regional leaderboards for top-ranked players.

**Parameters:**
- `region` (string, required): "americas" | "europe" | "se_asia" | "china"
- `limit` (number, optional): Number of players to show (default: 20)
- `format` (string, optional): "beautified" | "json"

#### `get_teams`
Professional teams with ratings and performance.

**Parameters:**
- `limit` (number, optional): Number of teams to show (default: 20)
- `format` (string, optional): "beautified" | "json"

#### `get_team_details`
Detailed team analysis with roster and recent matches.

**Parameters:**
- `team_id` (number, required): Team ID
- `format` (string, optional): "beautified" | "json"

### Hero & Meta Analysis

#### `get_hero_stats`
Global hero statistics and professional meta trends.

**Parameters:**
- `format` (string, optional): "beautified" | "json"

### Search & Discovery

#### `search_players`
Find players by name across the Dota 2 database.

**Parameters:**
- `query` (string, required): Player name to search for
- `format` (string, optional): "beautified" | "json"

### 🔥 Rampage Detection & Multi-Kill Analysis

#### `get_rampage_data` ⭐ **SIGNATURE FEATURE**
**Advanced rampage detection and multi-kill analysis** - Searches through 200+ recent matches to find confirmed rampage achievements with detailed multi-kill breakdowns.

**Parameters:**
- `account_id` (number, required): Steam32 account ID
- `format` (string, optional): "beautified" | "json"

**Key Features:**
- 🔍 **Deep Search**: Analyzes up to 200 recent matches
- 🎯 **Verified Data**: Only returns matches with confirmed multi_kills data
- 🔥 **Complete Multi-Kill Tracking**: Double, Triple, Ultra, and RAMPAGE detection
- 📊 **Rich Formatting**: Beautiful visual output with hero names, dates, and stats
- 🔗 **Verification Links**: Direct links to Dotabuff for match verification

**Example Output:**
```
🔥 RAMPAGE DATA ANALYSIS

📊 SEARCH RESULTS
────────────────────
🔍 Matches searched: 200
🔥 Rampage matches found: 3

🎯 CONFIRMED RAMPAGE MATCHES
──────────────────────────────

1. 🦸 Pudge - 2024-01-15
   🎮 Match ID: 7123456789
   ⏱️  Duration: 45:32
   💀 KDA: 25/8/15
   🔥 Rampages: 1
   📊 Multi-kills: Double(3) Triple(2) Ultra(1) RAMPAGE(1)
   🔗 Verify: https://www.dotabuff.com/matches/7123456789
```

## � Key Features

### Enhanced Visual Display
- **Progress Bars**: Visual win rate and performance indicators
- **Emoji Integration**: Contextual emojis for better readability
- **Structured Formatting**: Clean sections with dividers and headers
- **Rich Statistics**: Comprehensive data presentation

### Smart Data Processing
- **Rate Limiting**: Built-in API throttling to prevent rate limits
- **Error Handling**: Graceful error handling with informative messages
- **Data Validation**: Input validation and sanitization
- **Performance Optimization**: Efficient API usage and caching

### Comprehensive Coverage
- **All Game Modes**: Support for all Dota 2 game modes
- **All Regions**: Global leaderboards and regional analysis
- **Professional Scene**: Complete esports data integration
- **Historical Data**: Match history and trend analysis

## 🔧 Steam ID Formats

The server uses **Steam32 (Account ID)** format:

- **Steam64**: 76561198012345678 (17 digits)
- **Steam32/Account ID**: 12345678 (subtract 76561197960265728 from Steam64)
- **Use Steam32 format** for all API calls

## ⚙️ Configuration

### Environment Variables
- `OPENDOTA_API_KEY`: Optional API key for higher rate limits

### Timeout Settings
- Default timeout: 300 seconds (increased for complex operations)
- Supports batch processing and rate limiting

## 📈 Performance

### API Optimization
- **Batch Processing**: Efficient handling of multiple API calls
- **Smart Caching**: Hero data caching for improved performance
- **Rate Limiting**: Built-in delays to respect API limits
- **Error Recovery**: Graceful handling of failed requests

### Data Processing
- **Visual Formatting**: Rich text output with progress bars and emojis
- **Statistical Analysis**: Comprehensive performance calculations
- **Trend Analysis**: Historical performance tracking

## 🛠️ Requirements

- Node.js 18+
- Internet connection for OpenDota API
- Valid Steam32 account IDs for player analysis

## 📚 Data Sources

- **Primary**: [OpenDota API](https://docs.opendota.com/)
- **Hero Data**: Real-time hero statistics and meta information
- **Professional Data**: Tournament and team information
- **Player Data**: Comprehensive player statistics and match history

## 🚨 Troubleshooting

**No data returned**: Check that the account ID is in Steam32 format, not Steam64.

**Rate limiting**: The server includes built-in delays. For heavy usage, consider getting an OpenDota API key.

**Timeout errors**: Increase the timeout setting in your MCP configuration for complex operations.

**Invalid account ID**: Ensure you're using the correct Steam32 format (8-9 digit number).

## 🔗 Verification Links

All match data includes verification links to:
- **Dotabuff**: `https://www.dotabuff.com/matches/{match_id}`
- **OpenDota**: `https://www.opendota.com/matches/{match_id}`
- **Player Profiles**: `https://www.opendota.com/players/{account_id}`

## 📄 License

MIT License

---

**Dota 2 MCP Server v2.0** - Your comprehensive companion for Dota 2 data analysis and esports insights.
