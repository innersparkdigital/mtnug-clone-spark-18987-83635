import { useState, useEffect, ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Props {
  pageKey: string;
  pageLabel: string;
  children: ReactNode;
  /** Minutes before re-auth is required again. Default: 30 */
  ttlMinutes?: number;
}

/**
 * Wraps sensitive admin pages and requires the user to re-enter their password
 * before unlocking. The server decides whether the password was entered recently.
 */
const SensitiveAccessGate = ({ pageKey, pageLabel, children, ttlMinutes = 30 }: Props) => {
  const { user } = useAuth();
  const storageKey = `sensitive_unlock_${pageKey}`;
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Whether the page is unlocked is decided by the server, from when this sign-in
  // last had its password entered. Nothing stored in the browser can unlock it.
  const checkServer = async () => {
    const { data, error } = await (supabase as any).rpc("has_recent_password_check", { _minutes: ttlMinutes });
    return !error && data === true;
  };

  useEffect(() => {
    let cancelled = false;
    sessionStorage.removeItem(storageKey);
    checkServer().then((ok) => { if (!cancelled) setUnlocked(ok); });
    // Lock again as soon as the allowed time has passed.
    const timer = window.setInterval(() => {
      checkServer().then((ok) => { if (!cancelled) setUnlocked(ok); });
    }, 60_000);
    return () => { cancelled = true; window.clearInterval(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, ttlMinutes]);

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.email || !password) return;
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email: user.email, password });
    setLoading(false);
    if (error) {
      toast.error("Incorrect password");
      return;
    }
    setPassword("");
    if (!(await checkServer())) {
      toast.error("Could not confirm your password. Please try again.");
      return;
    }
    setUnlocked(true);
    toast.success(`${pageLabel} unlocked`);
  };

  if (unlocked) return <>{children}</>;

  return (
    <Dialog open onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md" onEscapeKeyDown={(e) => e.preventDefault()} onPointerDownOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <Lock className="h-4 w-4 text-primary" />
            <DialogTitle>Confirm your password</DialogTitle>
          </div>
          <DialogDescription>
            <span className="font-medium text-foreground">{pageLabel}</span> contains sensitive data. Re-enter your password to continue.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={verify} className="space-y-4">
          <div>
            <Label htmlFor="confirm-password">Password</Label>
            <Input
              id="confirm-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              required
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading || !password} className="w-full">
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Lock className="h-4 w-4 mr-2" />}
              Unlock
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default SensitiveAccessGate;