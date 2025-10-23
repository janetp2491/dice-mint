import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, TrendingUp } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Leaderboard = () => {
  const players = [
    { rank: 1, name: "CryptoKing", avatar: "👑", nfts: 127, rolls: 1543, winRate: 8.2, badge: "🥇" },
    { rank: 2, name: "DiceQueen", avatar: "👸", nfts: 98, rolls: 1205, winRate: 8.1, badge: "🥈" },
    { rank: 3, name: "LuckyRoller", avatar: "🍀", nfts: 85, rolls: 987, winRate: 8.6, badge: "🥉" },
    { rank: 4, name: "BlockchainBoss", avatar: "💎", nfts: 72, rolls: 891, winRate: 8.1 },
    { rank: 5, name: "NFT_Hunter", avatar: "🎯", nfts: 68, rolls: 845, winRate: 8.0 },
    { rank: 6, name: "Web3Wizard", avatar: "🧙", nfts: 61, rolls: 782, winRate: 7.8 },
    { rank: 7, name: "MetaMaster", avatar: "🦊", nfts: 58, rolls: 734, winRate: 7.9 },
    { rank: 8, name: "TokenTycoon", avatar: "💰", nfts: 52, rolls: 689, winRate: 7.5 },
    { rank: 9, name: "DeFiDegen", avatar: "🚀", nfts: 49, rolls: 623, winRate: 7.9 },
    { rank: 10, name: "ChainChampion", avatar: "⚡", nfts: 45, rolls: 578, winRate: 7.8 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold gradient-text mb-4 flex items-center justify-center gap-3">
            <Trophy className="h-10 w-10" />
            Global Leaderboard
          </h1>
          <p className="text-xl text-muted-foreground">
            Top rollers ranked by NFTs minted
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: "Total Players", value: "3,456", icon: TrendingUp },
            { label: "NFTs Minted", value: "12,847", icon: Medal },
            { label: "Total Rolls", value: "89,234", icon: Trophy },
          ].map((stat) => (
            <Card key={stat.label} className="glass p-6 text-center">
              <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Top 3 Podium */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* 2nd Place */}
          <Card className="glass p-8 text-center order-2 md:order-1 mt-8">
            <div className="text-6xl mb-4">{players[1].badge}</div>
            <div className="text-5xl mb-4">{players[1].avatar}</div>
            <h3 className="text-2xl font-bold mb-2">{players[1].name}</h3>
            <div className="text-4xl font-bold gradient-text mb-4">{players[1].nfts}</div>
            <div className="text-sm text-muted-foreground">NFTs Minted</div>
          </Card>

          {/* 1st Place */}
          <Card className="glass p-8 text-center order-1 md:order-2 border-2 border-primary/50 glow-pink">
            <div className="text-6xl mb-4">{players[0].badge}</div>
            <div className="text-6xl mb-4">{players[0].avatar}</div>
            <h3 className="text-3xl font-bold mb-2">{players[0].name}</h3>
            <div className="text-5xl font-bold gradient-text mb-4">{players[0].nfts}</div>
            <div className="text-sm text-muted-foreground">NFTs Minted</div>
            <Badge className="mt-4 bg-gradient-to-r from-primary to-secondary">
              🏆 Champion
            </Badge>
          </Card>

          {/* 3rd Place */}
          <Card className="glass p-8 text-center order-3 mt-8">
            <div className="text-6xl mb-4">{players[2].badge}</div>
            <div className="text-5xl mb-4">{players[2].avatar}</div>
            <h3 className="text-2xl font-bold mb-2">{players[2].name}</h3>
            <div className="text-4xl font-bold gradient-text mb-4">{players[2].nfts}</div>
            <div className="text-sm text-muted-foreground">NFTs Minted</div>
          </Card>
        </div>

        {/* Full Leaderboard */}
        <Card className="glass overflow-hidden">
          <div className="p-6 border-b border-border/50">
            <h2 className="text-2xl font-bold gradient-text">All Players</h2>
          </div>

          {/* Table Header */}
          <div className="hidden md:grid grid-cols-6 gap-4 p-6 border-b border-border/50 text-sm text-muted-foreground font-semibold">
            <div>Rank</div>
            <div className="col-span-2">Player</div>
            <div className="text-right">NFTs</div>
            <div className="text-right">Total Rolls</div>
            <div className="text-right">Win Rate</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-border/50">
            {players.map((player) => (
              <div
                key={player.rank}
                className={`grid md:grid-cols-6 gap-4 p-6 hover:bg-muted/50 transition-all ${
                  player.rank <= 3 ? "bg-primary/5" : ""
                }`}
              >
                {/* Rank */}
                <div className="flex items-center gap-3">
                  <div className="text-2xl font-bold text-muted-foreground">
                    #{player.rank}
                  </div>
                  {player.badge && <div className="text-2xl">{player.badge}</div>}
                </div>

                {/* Player */}
                <div className="col-span-2 flex items-center gap-3">
                  <div className="text-4xl">{player.avatar}</div>
                  <div>
                    <div className="font-semibold">{player.name}</div>
                    <div className="text-sm text-muted-foreground md:hidden">
                      {player.nfts} NFTs • {player.rolls} rolls
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="hidden md:flex items-center justify-end">
                  <div className="text-xl font-bold gradient-text">{player.nfts}</div>
                </div>
                <div className="hidden md:flex items-center justify-end text-muted-foreground">
                  {player.rolls.toLocaleString()}
                </div>
                <div className="hidden md:flex items-center justify-end">
                  <Badge variant="outline" className="border-primary/50 text-primary">
                    {player.winRate}%
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Your Rank */}
        <Card className="glass p-6 mt-6 border-2 border-primary/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-3xl">🎮</div>
              <div>
                <div className="font-semibold">Your Rank</div>
                <div className="text-sm text-muted-foreground">Keep rolling to climb!</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold gradient-text">#89</div>
              <div className="text-sm text-muted-foreground">8 NFTs</div>
            </div>
          </div>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default Leaderboard;
