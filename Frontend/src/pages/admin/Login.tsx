import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Lock, Mail, Loader2 } from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/gully-classes-logo-new.jpg";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // TODO: Replace with Supabase Auth
        // Specific credentials provided by user
        if (email.trim().toLowerCase() === "singhark94@gmail.com" && password.trim() === "Mumbai@86") {
            setTimeout(() => {
                localStorage.setItem("admin_session", "true");
                toast.success("Welcome back! Login successful.");
                navigate("/admin/dashboard");
                setLoading(false);
            }, 1000);
        } else {
            setTimeout(() => {
                toast.error("Invalid credentials. Please checking your email or password.");
                setLoading(false);
            }, 1000);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <Card className="w-full max-w-md shadow-lg border-t-4 border-primary">
                <CardHeader className="text-center space-y-4 pb-8">
                    <div className="w-32 h-32 bg-white rounded-full shadow-sm mx-auto p-2 flex items-center justify-center">
                        <img src={logo} alt="Logo" className="w-full h-full object-contain rounded-full" />
                    </div>
                    <div>
                        <CardTitle className="text-2xl font-bold font-display text-gray-900">Admin Panel</CardTitle>
                        <CardDescription>Sign in to manage the platform</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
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
                                />
                            </div>
                        </div>
                        <Button type="submit" className="w-full btn-primary py-5" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Signing in...
                                </>
                            ) : "Sign In"}
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="justify-center border-t py-4 text-sm text-gray-500">
                    Gully Classes Foundation Secure Access
                </CardFooter>
            </Card>
        </div>
    );
}
