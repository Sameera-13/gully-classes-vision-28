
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

import { isAuthorizedAdmin } from "@/lib/adminAuth";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [isSignUp, setIsSignUp] = useState(false); // Toggle for signup mode
    const [forgotPassword, setForgotPassword] = useState(false);
    const navigate = useNavigate();

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            toast.error("Please enter your email address.");
            return;
        }
        setLoading(true);
        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/admin/login`,
            });
            if (error) throw error;
            toast.success("Password reset email sent! Please check your inbox.");
            setForgotPassword(false);
        } catch (error: any) {
            console.error("Reset error:", error);
            toast.error(error.message || "Failed to send reset link.");
        } finally {
            setLoading(false);
        }
    };

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isSignUp) {
                // Sign Up Logic
                const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
                    email,
                    password,
                });

                if (signUpError) throw signUpError;

                if (signUpData.session && isAuthorizedAdmin(email)) {
                    sessionStorage.setItem("admin_session", "true");
                    toast.success("Admin account created and logged in!");
                    navigate("/admin/dashboard");
                    return;
                }

                if (isAuthorizedAdmin(email)) {
                    toast.success("Admin account created! You can now sign in.");
                } else {
                    toast.success("Account created! Wait for approval.");
                }
                setIsSignUp(false);
            } else {
                // Login Logic
                const { data, error: signInError } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });

                if (signInError) {
                    if (signInError.message.toLowerCase().includes("invalid login credentials")) {
                        toast.error("Invalid credentials. If you haven't created this admin account yet, click 'Sign Up' below.");
                    } else {
                        toast.error(signInError.message);
                    }
                    return;
                }

                if (data.user) {
                    // Check user role safely
                    let role = null;
                    try {
                        const { data: profile } = await supabase
                            .from('profiles')
                            .select('role')
                            .eq('id', data.user.id)
                            .maybeSingle();
                        role = profile?.role;
                    } catch (profileErr) {
                        console.warn("Profile table check skipped:", profileErr);
                    }

                    if (isAuthorizedAdmin(data.user.email, role)) {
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
                            {forgotPassword
                                ? "Reset Password"
                                : isSignUp
                                ? "Create Admin Account"
                                : "Admin Panel"}
                        </h2>
                        <p className="text-muted-foreground mt-2">
                            {forgotPassword
                                ? "Enter your registered email to receive a password reset link"
                                : isSignUp
                                ? "Request access to the dashboard"
                                : "Sign in to manage the platform"}
                        </p>
                    </div>

                    {forgotPassword ? (
                        <form onSubmit={handleResetPassword} className="space-y-4">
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

                            <Button type="submit" className="w-full btn-primary py-6" disabled={loading}>
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Sending Reset Link...
                                    </>
                                ) : (
                                    "Send Reset Link"
                                )}
                            </Button>

                            <div className="mt-4 text-center">
                                <button
                                    type="button"
                                    onClick={() => setForgotPassword(false)}
                                    className="text-sm font-medium text-primary hover:underline"
                                >
                                    Back to Sign In
                                </button>
                            </div>
                        </form>
                    ) : (
                        <>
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
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password">Password</Label>
                                        {!isSignUp && (
                                            <button
                                                type="button"
                                                onClick={() => setForgotPassword(true)}
                                                className="text-xs text-primary hover:underline"
                                            >
                                                Forgot password?
                                            </button>
                                        )}
                                    </div>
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
                        </>
                    )}
                </CardContent>
                <CardFooter className="justify-center border-t py-4 text-xs text-gray-400">
                    Gully Classes Foundation Secure Access
                </CardFooter>
            </Card>
        </div>
    );
}
