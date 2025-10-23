import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Dices, Wallet, Mail, Lock, User, Download } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const Signup = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [showWalletInput, setShowWalletInput] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    // Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate("/dashboard");
      }
    });
  }, [navigate]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
          data: {
            username: formData.username,
          },
        },
      });

      if (error) {
        toast.error("Signup failed", {
          description: error.message,
        });
      } else {
        toast.success("Account created!", {
          description: "Welcome to DiceMint! Let's start rolling.",
        });
        navigate("/dashboard");
      }
    } catch (error) {
      toast.error("An error occurred", {
        description: "Please try again later",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleWalletConnect = () => {
    if (showWalletInput && walletAddress) {
      // Store wallet address and proceed
      localStorage.setItem("walletAddress", walletAddress);
      toast.success("Wallet Connected!", {
        description: `Connected: ${walletAddress.slice(0, 8)}...`,
      });
      navigate("/dashboard");
    } else {
      setShowWalletInput(true);
    }
  };

  const handleDownloadHashPack = () => {
    const userAgent = navigator.userAgent.toLowerCase();
    let storeUrl = "https://www.hashpack.app/download";
    
    if (/android/.test(userAgent)) {
      storeUrl = "https://play.google.com/store/apps/details?id=app.hashpack.wallet";
    } else if (/iphone|ipad|ipod/.test(userAgent)) {
      storeUrl = "https://apps.apple.com/app/hashpack/id1615849388";
    }
    
    window.open(storeUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/20 via-background to-background animate-pulse-glow" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMTA1LDE4MCwwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8 group">
          <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-secondary glow-pink transition-all group-hover:glow-strong">
            <Dices className="h-8 w-8 text-background" />
          </div>
          <span className="text-2xl font-bold gradient-text">DiceMint</span>
        </Link>

        <Card className="glass p-8 border-2 border-primary/20">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold gradient-text mb-2">Join DiceMint</h1>
            <p className="text-muted-foreground">Create your account and start earning</p>
          </div>

          {/* Wallet Connect */}
          <div className="space-y-3 mb-6">
            {showWalletInput && (
              <div className="space-y-2 animate-fade-in">
                <Label htmlFor="wallet" className="text-foreground">Wallet Address (0.0.xxxxx)</Label>
                <Input
                  id="wallet"
                  type="text"
                  placeholder="0.0.12345"
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  className="bg-background/50 border-border/50 focus:border-primary"
                />
              </div>
            )}
            <Button
              onClick={handleWalletConnect}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 glow-pink h-12"
              size="lg"
            >
              <Wallet className="h-5 w-5 mr-2" />
              {showWalletInput ? "Connect Wallet" : "Sign up with HashPack"}
            </Button>
            <Button
              onClick={handleDownloadHashPack}
              variant="outline"
              className="w-full border-primary/50 text-primary hover:bg-primary/10 h-12"
              size="lg"
            >
              <Download className="h-5 w-5 mr-2" />
              Download HashPack Wallet
            </Button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or create with email</span>
            </div>
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-foreground">Username</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="username"
                  type="text"
                  placeholder="CryptoKing"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="pl-10 bg-background/50 border-border/50 focus:border-primary"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-10 bg-background/50 border-border/50 focus:border-primary"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="pl-10 bg-background/50 border-border/50 focus:border-primary"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-foreground">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="pl-10 bg-background/50 border-border/50 focus:border-primary"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary/20 hover:bg-primary/30 border border-primary/50 text-primary h-12"
              disabled={isLoading}
            >
              {isLoading ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link to="/auth/login" className="text-primary hover:underline font-semibold">
              Login
            </Link>
          </p>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-6">
          By signing up, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default Signup;
