import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, CheckCircle2, Clock } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/integrations/supabase/client";

const Transactions = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [displayCount, setDisplayCount] = useState(10);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate("/auth/login");
      else {
        setUser(session.user);
        loadTransactions(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) navigate("/auth/login");
      else setUser(session.user);
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const loadTransactions = async (userId: string) => {
    setLoading(true);
    const { data } = await supabase
      .from("transactions")
      .select("*")
      .eq("user_id", userId)
      .order("timestamp", { ascending: false });

    if (data) setTransactions(data);
    setLoading(false);
  };

  const viewOnMirrorNode = (txHash: string) => {
    window.open(`https://hashscan.io/testnet/transaction/${txHash}`, "_blank");
  };

  if (!user) return null;

  const mockTransactions = [
    {
      id: 1,
      type: "NFT Mint",
      txHash: "0x1a2b3c4d5e6f7g8h9i0j",
      timestamp: "2025-01-20 14:32:15",
      result: "Legendary NFT",
      status: "confirmed",
      blockNumber: 12847562,
    },
    {
      id: 2,
      type: "Token Reward",
      txHash: "0x2b3c4d5e6f7g8h9i0j1k",
      timestamp: "2025-01-20 14:28:42",
      result: "50 $DICE",
      status: "confirmed",
      blockNumber: 12847521,
    },
    {
      id: 3,
      type: "Dice Roll",
      txHash: "0x3c4d5e6f7g8h9i0j1k2l",
      timestamp: "2025-01-20 14:25:18",
      result: "Roll: 3",
      status: "confirmed",
      blockNumber: 12847489,
    },
    {
      id: 4,
      type: "NFT Mint",
      txHash: "0x4d5e6f7g8h9i0j1k2l3m",
      timestamp: "2025-01-20 13:45:33",
      result: "Epic NFT",
      status: "confirmed",
      blockNumber: 12847234,
    },
    {
      id: 5,
      type: "Token Reward",
      txHash: "0x5e6f7g8h9i0j1k2l3m4n",
      timestamp: "2025-01-20 13:12:09",
      result: "40 $DICE",
      status: "confirmed",
      blockNumber: 12847098,
    },
    {
      id: 6,
      type: "Dice Roll",
      txHash: "0x6f7g8h9i0j1k2l3m4n5o",
      timestamp: "2025-01-20 12:58:47",
      result: "Roll: 2",
      status: "confirmed",
      blockNumber: 12846987,
    },
    {
      id: 7,
      type: "Token Reward",
      txHash: "0x7g8h9i0j1k2l3m4n5o6p",
      timestamp: "2025-01-20 12:34:21",
      result: "30 $DICE",
      status: "pending",
      blockNumber: null,
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "NFT Mint":
        return "bg-primary/20 text-primary border-primary/50";
      case "Token Reward":
        return "bg-secondary/20 text-secondary border-secondary/50";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold gradient-text mb-4">Transaction History</h1>
          <p className="text-xl text-muted-foreground">
            All your game actions verified on Hedera blockchain
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: "Total Transactions", value: "127" },
            { label: "NFTs Minted", value: "8" },
            { label: "Tokens Earned", value: "2,456" },
            { label: "Success Rate", value: "99.2%" },
          ].map((stat) => (
            <Card key={stat.label} className="glass p-6 text-center">
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Transactions List */}
        <Card className="glass overflow-hidden">
          <div className="p-6 border-b border-border/50">
            <h2 className="text-2xl font-bold gradient-text">Recent Transactions</h2>
          </div>

          <div className="divide-y divide-border/50">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="p-6 hover:bg-muted/50 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Type & Status */}
                  <div className="flex items-center gap-3 md:w-48">
                    <div
                      className={`p-2 rounded-lg ${
                        tx.status === "confirmed" ? "bg-green-500/20" : "bg-yellow-500/20"
                      }`}
                    >
                      {tx.status === "confirmed" ? (
                        <CheckCircle className="h-5 w-5 text-green-400" />
                      ) : (
                        <Clock className="h-5 w-5 text-yellow-400" />
                      )}
                    </div>
                    <div>
                      <Badge className={getTypeColor(tx.type)}>{tx.type}</Badge>
                      <div className="text-xs text-muted-foreground mt-1 capitalize">
                        {tx.status}
                      </div>
                    </div>
                  </div>

                  {/* Transaction Details */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 font-mono text-sm">
                      <span className="text-muted-foreground">TX:</span>
                      <span className="text-primary">{tx.txHash}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0 hover:text-primary"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span>{tx.timestamp}</span>
                      {tx.blockNumber && (
                        <>
                          <span>•</span>
                          <span>Block #{tx.blockNumber.toLocaleString()}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Result */}
                  <div className="md:w-40 text-right">
                    <div className="font-semibold text-lg gradient-text">{tx.result}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="p-6 border-t border-border/50 text-center">
            <Button
              variant="outline"
              className="border-primary/50 text-primary hover:bg-primary/10"
            >
              Load More Transactions
            </Button>
          </div>
        </Card>

        {/* Mirror Node Info */}
        <Card className="glass p-8 mt-12">
          <h3 className="text-2xl font-bold gradient-text mb-6">About Mirror Node Verification</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold mb-3 text-primary">What is Mirror Node?</h4>
              <p className="text-sm text-muted-foreground mb-4">
                The Hedera Mirror Node provides a historical record of all transactions and data on the
                Hedera network. Every game action in DiceMint is permanently recorded and publicly verifiable.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-primary">How to Verify</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Click the external link icon next to any transaction hash to view the complete transaction
                details on the Hedera Mirror Node explorer, including timestamp, consensus, and smart contract calls.
              </p>
              <Button
                variant="outline"
                className="border-primary/50 text-primary hover:bg-primary/10"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Visit Mirror Node
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default Transactions;
