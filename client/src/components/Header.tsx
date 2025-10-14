import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BarChart3, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function Header() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/auth/logout", {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
      toast({
        title: "Logged out",
        description: "You've been successfully logged out.",
      });
      setLocation('/');
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <a className="flex items-center gap-2" data-testid="link-header-logo">
              <BarChart3 className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold">PredictIQ</span>
            </a>
          </Link>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            
            {isAuthenticated ? (
              <>
                <Link href="/">
                  <a>
                    <Button variant="ghost" data-testid="button-dashboard">
                      Dashboard
                    </Button>
                  </a>
                </Link>
                {user?.subscriptionTier === 'free' && (
                  <Link href="/subscribe">
                    <a>
                      <Button variant="default" data-testid="button-upgrade">
                        Upgrade to Pro
                      </Button>
                    </a>
                  </Link>
                )}
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  disabled={logoutMutation.isPending}
                  data-testid="button-logout"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {logoutMutation.isPending ? "Logging out..." : "Logout"}
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <a>
                    <Button variant="ghost" data-testid="button-login">
                      Sign In
                    </Button>
                  </a>
                </Link>
                <Link href="/register">
                  <a>
                    <Button data-testid="button-register">
                      Sign Up
                    </Button>
                  </a>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
