import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, Coins, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [diceResult, setDiceResult] = useState<number | null>(null);
  const [stats, setStats] = useState({
    totalRolls: 0,
    nftsMinted: 0,
    tokensEarned: 0,
  });
  const [recentRolls, setRecentRolls] = useState<any[]>([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth/login");
      } else {
        setUser(session.user);
        loadUserData(session.user.id);
        loadRecentRolls(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate("/auth/login");
      } else {
        setUser(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const loadUserData = async (userId: string) => {
    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (profile) {
      setStats({
        totalRolls: profile.total_rolls || 0,
        nftsMinted: profile.total_nfts_minted || 0,
        tokensEarned: Number(profile.total_tokens_earned) || 0,
      });
    } else {
      await supabase.from("profiles").insert({
        user_id: userId,
        total_rolls: 0,
        total_nfts_minted: 0,
        total_tokens_earned: 0,
      });
    }
  };

  const loadRecentRolls = async (userId: string) => {
    const { data } = await supabase
      .from("dice_rolls")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(5);

    if (data) {
      setRecentRolls(data);
    }
  };

  const rollDice = async () => {
    if (!user) return;

    setIsRolling(true);
    setDiceResult(null);

    const result = Math.floor(Math.random() * 6) + 1;

    setTimeout(async () => {
      setDiceResult(result);
      setIsRolling(false);

      let rewardType = "Nothing";
      let rewardAmount = 0;
      let nftId = null;

      // NFT minting logic
      if (result === 6) {
        const rarities = ["Common", "Rare", "Epic", "Legendary"];
        const rarity = rarities[Math.floor(Math.random() * rarities.length)];
        
        const txHash = `0x${Math.random().toString(16).substr(2, 64)}`;
        
        const { data: nft } = await supabase
          .from("nfts")
          .insert({
            user_id: user.id,
            token_id: `DICE-${Date.now()}`,
            name: `Lucky Dice #${Date.now()}`,
            image_url: "/dices.png",
            rarity,
            roll_result: result,
            transaction_hash: txHash,
          })
          .select()
          .single();

        if (nft) {
          nftId = nft.id;
          rewardType = "NFT";
          
          await supabase.from("transactions").insert({
            user_id: user.id,
            transaction_hash: txHash,
            transaction_type: "NFT Mint",
            status: "Confirmed",
            details: `Minted ${rarity} NFT`,
            result: `Roll: ${result}`,
            block_number: Math.floor(Math.random() * 1000000),
          });

          toast.success("🎉 NFT Minted!", {
            description: `You rolled a ${result} and minted a ${rarity} Lucky Dice NFT!`,
          });
        }
      } else if (result >= 4) {
        rewardAmount = result * 10;
        rewardType = "Tokens";
        
        const txHash = `0x${Math.random().toString(16).substr(2, 64)}`;
        
        await supabase.from("transactions").insert({
          user_id: user.id,
          transaction_hash: txHash,
          transaction_type: "Token Reward",
          amount: rewardAmount,
          status: "Confirmed",
          details: `Earned ${rewardAmount} DICE tokens`,
          result: `Roll: ${result}`,
          block_number: Math.floor(Math.random() * 1000000),
        });

        toast.success("💰 Tokens Earned!", {
          description: `You rolled a ${result} and earned ${rewardAmount} DICE tokens!`,
        });
      } else {
        toast.info("Try Again!", {
          description: `You rolled a ${result}. Roll 4+ for tokens, 6 for NFTs!`,
        });
      }

      const txHash = `0x${Math.random().toString(16).substr(2, 64)}`;
      await supabase.from("transactions").insert({
        user_id: user.id,
        transaction_hash: txHash,
        transaction_type: "Roll",
        status: "Confirmed",
        details: `Dice roll result: ${result}`,
        result: rewardType !== "Nothing" ? `Reward: ${rewardType}` : "No reward",
        block_number: Math.floor(Math.random() * 1000000),
      });

      await supabase.from("dice_rolls").insert({
        user_id: user.id,
        roll_result: result,
        reward_type: rewardType,
        reward_amount: rewardAmount,
        nft_id: nftId,
      });

      const newTotalRolls = stats.totalRolls + 1;
      const newNftsMinted = stats.nftsMinted + (rewardType === "NFT" ? 1 : 0);
      const newTokensEarned = stats.tokensEarned + rewardAmount;

      await supabase
        .from("profiles")
        .update({
          total_rolls: newTotalRolls,
          total_nfts_minted: newNftsMinted,
          total_tokens_earned: newTokensEarned,
        })
        .eq("user_id", user.id);

      setStats({
        totalRolls: newTotalRolls,
        nftsMinted: newNftsMinted,
        tokensEarned: newTokensEarned,
      });

      loadRecentRolls(user.id);
    }, 2000);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="glass p-6 border-primary/20">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/20">
                  <Trophy className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Rolls</p>
                  <p className="text-3xl font-bold gradient-text">{stats.totalRolls}</p>
                </div>
              </div>
            </Card>

            <Card className="glass p-6 border-primary/20">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-secondary/20">
                  <Sparkles className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">NFTs Minted</p>
                  <p className="text-3xl font-bold gradient-text">{stats.nftsMinted}</p>
                </div>
              </div>
            </Card>

            <Card className="glass p-6 border-primary/20">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-accent/20">
                  <Coins className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tokens Earned</p>
                  <p className="text-3xl font-bold gradient-text">{stats.tokensEarned}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Dice Roll Section */}
          <Card className="glass p-12 border-2 border-primary/20 mb-12">
            <div className="text-center space-y-8">
              <div>
                <h2 className="text-4xl font-bold gradient-text mb-2">Roll Your Luck</h2>
                <p className="text-muted-foreground">Roll 4-5 for tokens, 6 for NFT!</p>
              </div>

              {/* Dice Display */}
              <div className={`relative mx-auto w-32 h-32 ${isRolling ? "animate-spin" : ""}`}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-2xl glow-pink flex items-center justify-center">
                  {diceResult !== null && !isRolling ? (
                    <span className="text-6xl font-bold text-background">{diceResult}</span>
                  ) : (
                    <span className="text-6xl">🎲</span>
                  )}
                </div>
              </div>

              <Button
                onClick={rollDice}
                disabled={isRolling}
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 glow-pink h-14 px-12 text-lg"
              >
                {isRolling ? "Rolling..." : "Roll Now 🎲"}
              </Button>
            </div>
          </Card>

          {/* Recent Rolls */}
          <Card className="glass p-8 border-primary/20">
            <h3 className="text-2xl font-bold gradient-text mb-6">Recent Rolls</h3>
            <div className="space-y-4">
              {recentRolls.length > 0 ? (
                recentRolls.map((roll) => (
                  <div
                    key={roll.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-muted/20 border border-border/50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        <span className="text-2xl font-bold text-background">{roll.roll_result}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {roll.reward_type === "NFT"
                            ? "NFT Minted 🎉"
                            : roll.reward_type === "Tokens"
                            ? `${roll.reward_amount} DICE Tokens`
                            : "No Reward"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(roll.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No rolls yet. Start rolling to see your history!
                </p>
              )}
            </div>
          </Card>

          {/* Game Rules */}
          <Card className="glass p-8 border-primary/20 mt-12">
            <h3 className="text-2xl font-bold gradient-text mb-6">Game Rules</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="text-4xl">🎲</div>
                <h4 className="font-semibold text-foreground">Roll 1-3</h4>
                <p className="text-sm text-muted-foreground">Try again! No rewards this time.</p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl">💰</div>
                <h4 className="font-semibold text-foreground">Roll 4-5</h4>
                <p className="text-sm text-muted-foreground">Earn DICE tokens! 4 = 40 tokens, 5 = 50 tokens</p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl">🎨</div>
                <h4 className="font-semibold text-foreground">Roll 6</h4>
                <p className="text-sm text-muted-foreground">Mint a Lucky Dice NFT on Hedera!</p>
              </div>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
