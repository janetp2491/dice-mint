import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dices, Wallet, Sparkles, Shield, Trophy, Zap } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Landing = () => {
  const features = [
    {
      icon: Dices,
      title: "Roll & Earn",
      description: "Every roll is a chance to mint exclusive NFTs and earn $DICE tokens.",
    },
    {
      icon: Shield,
      title: "Blockchain Verified",
      description: "All game outcomes verified on Hedera blockchain via Mirror Node.",
    },
    {
      icon: Sparkles,
      title: "Rare NFT Drops",
      description: "From Common to Legendary - mint unique collectibles with every lucky roll.",
    },
    {
      icon: Zap,
      title: "Instant Rewards",
      description: "Smart contracts ensure fair, instant payouts with zero intermediaries.",
    },
  ];

  const steps = [
    { number: "01", title: "Connect Wallet", description: "Link your HashPack wallet to get started" },
    { number: "02", title: "Roll the Dice", description: "Test your luck with provably fair rolls" },
    { number: "03", title: "Mint NFTs", description: "Lucky rolls trigger automatic NFT mints" },
    { number: "04", title: "Earn Rewards", description: "Collect $DICE tokens and rare collectibles" },
  ];

  const topPlayers = [
    { rank: 1, name: "CryptoKing", nfts: 127, avatar: "👑" },
    { rank: 2, name: "DiceQueen", nfts: 98, avatar: "👸" },
    { rank: 3, name: "LuckyRoller", nfts: 85, avatar: "🍀" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-radial from-primary/20 via-background to-background animate-pulse-glow" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMTA1LDE4MCwwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            {/* Floating dice icon */}
            <div className="inline-block p-6 rounded-3xl bg-gradient-to-br from-primary to-secondary glow-strong float">
              <Dices className="h-16 w-16 text-background" />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="gradient-text">Roll the Dice.</span>
              <br />
              <span className="gradient-text">Mint Your Luck.</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              A decentralized play-to-earn game built on Hedera. Every roll is verifiable, every reward is yours.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button
                size="lg"
                asChild
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 glow-pink text-lg px-8 h-14"
              >
                <Link to="/dashboard">
                  🎮 Play Now
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 text-primary hover:bg-primary/10 text-lg px-8 h-14"
              >
                <Wallet className="h-5 w-5 mr-2" />
                Connect HashPack
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-12 max-w-2xl mx-auto">
              {[
                { label: "NFTs Minted", value: "12,847" },
                { label: "Total Rolls", value: "89,234" },
                { label: "Active Players", value: "3,456" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">Four simple steps to start earning</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <Card key={index} className="glass p-6 text-center hover:border-primary/50 transition-all">
                <div className="text-5xl font-bold gradient-text mb-4">{step.number}</div>
                <h3 className="text-xl font-semibold mb-2 text-primary">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-card/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-4">Why DiceMint?</h2>
            <p className="text-muted-foreground text-lg">Built on cutting-edge blockchain technology</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="glass p-6 hover:border-primary/50 transition-all group">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 w-fit mb-4 group-hover:glow-pink transition-all">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* On-Chain Transparency */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="glass p-12 text-center">
            <Trophy className="h-16 w-16 text-primary mx-auto mb-6 float" />
            <h2 className="text-4xl font-bold gradient-text mb-6">100% On-Chain Transparency</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                { label: "Smart Contracts", desc: "Ensure fair rolls and automatic rewards" },
                { label: "Hedera Token Service", desc: "Instant NFT minting on lucky rolls" },
                { label: "Mirror Node Verification", desc: "Every transaction publicly auditable" },
              ].map((item, index) => (
                <div key={index}>
                  <h3 className="text-xl font-semibold text-primary mb-2">{item.label}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section className="py-20 bg-card/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold gradient-text mb-4">Top Players</h2>
            <p className="text-muted-foreground text-lg">Join the ranks of legendary rollers</p>
          </div>

          <div className="max-w-2xl mx-auto space-y-4">
            {topPlayers.map((player) => (
              <Card
                key={player.rank}
                className="glass p-6 flex items-center justify-between hover:border-primary/50 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl">{player.avatar}</div>
                  <div>
                    <div className="font-semibold">{player.name}</div>
                    <div className="text-sm text-muted-foreground">Rank #{player.rank}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold gradient-text">{player.nfts}</div>
                  <div className="text-sm text-muted-foreground">NFTs Minted</div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" asChild className="border-primary/50 text-primary hover:bg-primary/10">
              <Link to="/leaderboard">View Full Leaderboard →</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
