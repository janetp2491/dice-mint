import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Dices, Wallet, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [walletAddress, setWalletAddress] = useState<string>("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    const stored = localStorage.getItem("walletAddress");
    if (stored) setWalletAddress(stored);

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Logout failed", { description: error.message });
    } else {
      localStorage.removeItem("walletAddress");
      toast.success("Logged out successfully");
      navigate("/");
    }
  };

  const handleConnectWallet = () => {
    navigate("/auth/login");
  };

  const navLinks = [
    { name: "Play", path: "/dashboard" },
    { name: "NFTs", path: "/nfts" },
    { name: "Leaderboard", path: "/leaderboard" },
    { name: "Transactions", path: "/transactions" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-primary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-secondary glow-pink transition-all group-hover:glow-strong">
              <Dices className="h-6 w-6 text-background" />
            </div>
            <span className="text-xl font-bold gradient-text">DiceMint</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg transition-all ${
                  location.pathname === link.path
                    ? "bg-primary/20 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {!user ? (
              <>
                <Button variant="ghost" asChild className="hidden sm:inline-flex">
                  <Link to="/auth/login">Login</Link>
                </Button>
                <Button
                  onClick={handleConnectWallet}
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 glow-pink"
                >
                  <Wallet className="h-4 w-4 mr-2" />
                  Connect Wallet
                </Button>
              </>
            ) : (
              <>
                {walletAddress && (
                  <Button
                    variant="outline"
                    className="border-primary/50 text-primary hover:bg-primary/10 hidden sm:inline-flex"
                  >
                    <Wallet className="h-4 w-4 mr-2" />
                    {walletAddress.slice(0, 10)}...
                  </Button>
                )}
                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
