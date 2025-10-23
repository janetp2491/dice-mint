import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Sparkles } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/integrations/supabase/client";

const NFTGallery = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [nfts, setNfts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth/login");
      } else {
        setUser(session.user);
        loadNFTs(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) navigate("/auth/login");
      else setUser(session.user);
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const loadNFTs = async (userId: string) => {
    setLoading(true);
    const { data } = await supabase
      .from("nfts")
      .select("*")
      .eq("user_id", userId)
      .order("mint_date", { ascending: false });

    if (data) setNfts(data);
    setLoading(false);
  };

  const viewOnMirrorNode = (txHash: string) => {
    window.open(`https://hashscan.io/testnet/transaction/${txHash}`, "_blank");
  };

  if (!user) return null;

  const mockNfts = [
    {
      id: 1,
      name: "Lucky Dice #127",
      rarity: "Legendary",
      roll: 6,
      mintDate: "2025-01-15",
      image: "🎲",
      color: "from-yellow-500 to-orange-500",
      borderColor: "border-yellow-500/50",
    },
    {
      id: 2,
      name: "Lucky Dice #089",
      rarity: "Epic",
      roll: 6,
      mintDate: "2025-01-12",
      image: "🎲",
      color: "from-purple-500 to-pink-500",
      borderColor: "border-purple-500/50",
    },
    {
      id: 3,
      name: "Lucky Dice #045",
      rarity: "Rare",
      roll: 6,
      mintDate: "2025-01-08",
      image: "🎲",
      color: "from-blue-500 to-cyan-500",
      borderColor: "border-blue-500/50",
    },
    {
      id: 4,
      name: "Lucky Dice #023",
      rarity: "Uncommon",
      roll: 6,
      mintDate: "2025-01-05",
      image: "🎲",
      color: "from-green-500 to-emerald-500",
      borderColor: "border-green-500/50",
    },
    {
      id: 5,
      name: "Lucky Dice #012",
      rarity: "Common",
      roll: 6,
      mintDate: "2025-01-02",
      image: "🎲",
      color: "from-gray-500 to-slate-500",
      borderColor: "border-gray-500/50",
    },
    {
      id: 6,
      name: "Lucky Dice #008",
      rarity: "Common",
      roll: 6,
      mintDate: "2024-12-28",
      image: "🎲",
      color: "from-gray-500 to-slate-500",
      borderColor: "border-gray-500/50",
    },
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Legendary":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
      case "Epic":
        return "bg-purple-500/20 text-purple-400 border-purple-500/50";
      case "Rare":
        return "bg-blue-500/20 text-blue-400 border-blue-500/50";
      case "Uncommon":
        return "bg-green-500/20 text-green-400 border-green-500/50";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/50";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold gradient-text mb-4 flex items-center justify-center gap-3">
            <Sparkles className="h-10 w-10" />
            Your NFT Collection
          </h1>
          <p className="text-xl text-muted-foreground">
            All your Lucky Dice NFTs minted from winning rolls
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: "Total NFTs", value: "6" },
            { label: "Legendary", value: "1" },
            { label: "Epic", value: "1" },
            { label: "Total Value", value: "420 ℏ" },
          ].map((stat) => (
            <Card key={stat.label} className="glass p-6 text-center">
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* NFT Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nfts.map((nft) => (
            <Card
              key={nft.id}
              className={`glass overflow-hidden hover:border-primary/50 transition-all group border-2 ${nft.borderColor}`}
            >
              {/* NFT Image */}
              <div className={`aspect-square bg-gradient-to-br ${nft.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="text-9xl group-hover:scale-110 transition-transform">
                  {nft.image}
                </div>
                <Badge className={`absolute top-4 right-4 ${getRarityColor(nft.rarity)}`}>
                  {nft.rarity}
                </Badge>
              </div>

              {/* NFT Details */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold mb-2">{nft.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Roll Result: {nft.roll}</span>
                    <span>•</span>
                    <span>Minted: {nft.mintDate}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/50">
                  <Button
                    variant="outline"
                    className="w-full border-primary/50 text-primary hover:bg-primary/10"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View on Mirror Node
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State (if no NFTs) */}
        {nfts.length === 0 && (
          <Card className="glass p-12 text-center">
            <div className="text-6xl mb-6">🎲</div>
            <h3 className="text-2xl font-bold mb-4">No NFTs Yet</h3>
            <p className="text-muted-foreground mb-6">
              Start rolling to mint your first Lucky Dice NFT!
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 glow-pink"
            >
              Roll Now
            </Button>
          </Card>
        )}

        {/* Info Section */}
        <Card className="glass p-8 mt-12">
          <h3 className="text-2xl font-bold gradient-text mb-6">About Lucky Dice NFTs</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold mb-3 text-primary">Rarity System</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Legendary</span>
                  <span className="text-yellow-400">1% drop rate</span>
                </div>
                <div className="flex justify-between">
                  <span>Epic</span>
                  <span className="text-purple-400">5% drop rate</span>
                </div>
                <div className="flex justify-between">
                  <span>Rare</span>
                  <span className="text-blue-400">15% drop rate</span>
                </div>
                <div className="flex justify-between">
                  <span>Uncommon</span>
                  <span className="text-green-400">30% drop rate</span>
                </div>
                <div className="flex justify-between">
                  <span>Common</span>
                  <span className="text-gray-400">49% drop rate</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-primary">Smart Contract</h4>
              <p className="text-sm text-muted-foreground mb-4">
                All Lucky Dice NFTs are minted via Hedera Token Service (HTS) when you roll a 6.
                Each NFT is unique and verifiable on the Hedera blockchain.
              </p>
              <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Contract
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default NFTGallery;
