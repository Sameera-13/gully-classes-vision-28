
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Lock, Mail, Loader2, UserPlus, LogIn } from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/gully-classes-logo-new.jpg";
import { supabase } from "@/lib/supabase";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [isSignUp, setIsSignUp] = useState(false); // Toggle for signup mode
    const navigate = useNavigate();

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isSignUp) {
                // Sign Up Logic
                const { error: signUpError } = await supabase.auth.signUp({
                    email,
                    password,
                });

                if (signUpError) throw signUpError;

                toast.success("Account created! Wait for approval.");
                setIsSignUp(false);
            } else {
                // Login Logic
                const { data, error: signInError } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });

                if (signInError) throw signInError;

                if (data.user) {
                    // Check user role
                    const { data: profile, error: profileError } = await supabase
                        .from('profiles')
                        .select('role')
                        .eq('id', data.user.id)
                        .single();

                    if (profileError) {
                        console.error("Profile error:", profileError);
                        toast.error("Could not verify permissions.");
                        await supabase.auth.signOut();
                        return;
                    }

                    if (profile?.role === 'admin' || data.user.email === 'sameera.chauhan.13@gmail.com') {
                        sessionStorage.setItem("admin_session", "true");
                        toast.success("Welcome back! Login successful.");
                        navigate("/admin/dashboard");
                    } else {
                        toast.error("Your account is pending approval by an admin.");
                        await supabase.auth.signOut();
                    }
                }
            }
        } catch (error: any) {
            console.error("Auth error:", error);
            toast.error(error.message || "Authentication failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <Card className="w-full max-w-md shadow-lg border-t-4 border-primary">
                <CardHeader className="text-center space-y-4 pb-8">
                    <div className="w-32 h-32 bg-white rounded-full shadow-sm mx-auto p-2 flex items-center justify-center">
                        <img src={logo} alt="Logo" className="w-full h-full object-contain rounded-full" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold font-display text-gray-900">
                            {isSignUp ? "Create Admin Account" : "Admin Panel"}
                        </h2>
                        <p className="text-muted-foreground mt-2">
                            {isSignUp ? "Request access to the dashboard" : "Sign in to manage the platform"}
                        </p>
                    </div>

                    <form onSubmit={handleAuth} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="admin@example.com"
                                    className="pl-10"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    className="pl-10"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    minLength={6}
                                />
                            </div>
                        </div>

                        <Button type="submit" className="w-full btn-primary py-6" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    {isSignUp ? "Creating Account..." : "Signing in..."}
                                </>
                            ) : (
                                <div className="flex items-center justify-center w-full">
                                    {isSignUp ? <UserPlus className="mr-2 h-4 w-4" /> : <LogIn className="mr-2 h-4 w-4" />}
                                    <span>{isSignUp ? "Sign Up" : "Sign In"}</span>
                                </div>
                            )}
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <button
                            type="button"
                            onClick={() => setIsSignUp(!isSignUp)}
                            className="text-sm font-medium text-primary hover:text-primary/80 hover:underline transition-colors"
                        >
                            {isSignUp
                                ? "Already have an account? Sign In"
                                : "Don't have an account? Sign Up"}
                        </button>
                    </div>
                </CardContent>
                <CardFooter className="justify-center border-t py-4 text-xs text-gray-400">
                    Gully Classes Foundation Secure Access
                </CardFooter>
            </Card>
        </div>
    );
}
