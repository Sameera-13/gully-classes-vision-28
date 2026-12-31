
import { useEffect, useState } from "react";
import { Outlet, useNavigate, useLocation, Link } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    Calendar,
    Image as ImageIcon,
    MessageSquare,
    LogOut,
    Menu,
    X,
    Loader2,
    Banknote,
    UserCircle,
    Newspaper,
    Map,
    QrCode,
    HeartHandshake
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster } from "sonner";
import logo from "@/assets/gully-classes-logo-new.jpg";
import { supabase } from "@/lib/supabase";
import { isAuthorizedAdmin } from "@/lib/adminAuth";

export default function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [verifying, setVerifying] = useState(true);
    const [userEmail, setUserEmail] = useState("");

    useEffect(() => {
        checkAuth();
    }, [location.pathname]);

    const checkAuth = async () => {
        try {
            const { data: { session } } = await supabase.auth.getSession();

            if (session && session.user) {
                setUserEmail(session.user.email || "");

                // Verify Role safely without failing on missing profiles table
                let role = null;
                try {
                    const { data: profile } = await supabase
                        .from('profiles')
                        .select('role')
                        .eq('id', session.user.id)
                        .maybeSingle();
                    role = profile?.role;
                } catch (err) {
                    console.warn("Could not check profiles table:", err);
                }

                if (!isAuthorizedAdmin(session.user.email, role)) {
                    console.log("Not an authorized admin:", session.user.email);
                    await supabase.auth.signOut();
                    localStorage.removeItem("admin_session"); // Clean up old if any
                    sessionStorage.removeItem("admin_session");
                    navigate("/admin/login");
                }
            } else {
                const legacySession = sessionStorage.getItem("admin_session") || localStorage.getItem("admin_session");
                if (!legacySession) {
                    navigate("/admin/login");
                } else {
                    localStorage.removeItem("admin_session");
                    sessionStorage.removeItem("admin_session");
                    navigate("/admin/login");
                }
            }
        } catch (error) {
            console.error("Auth check failed", error);
            navigate("/admin/login");
        } finally {
            setVerifying(false);
        }
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        localStorage.removeItem("admin_session");
        sessionStorage.removeItem("admin_session");
        navigate("/admin/login");
    };

    const navItems = [
        { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
        { name: "Users", path: "/admin/users", icon: UserCircle },
        { name: "Donations", path: "/admin/donations", icon: Banknote },
        { name: "Fundraiser", path: "/admin/fundraiser", icon: HeartHandshake },
        { name: "Manual Records", path: "/admin/manual-donations", icon: FileText },
        { name: "Volunteers", path: "/admin/volunteers", icon: Users },
        { name: "Safai Yatra", path: "/admin/safai-yatra", icon: Map },
        { name: "Events", path: "/admin/events", icon: Calendar },
        { name: "Gallery", path: "/admin/gallery", icon: ImageIcon },
        { name: "Blog", path: "/admin/blog", icon: Newspaper },
        { name: "Messages", path: "/admin/messages", icon: MessageSquare },
        { name: "Internship Apps", path: "/admin/internships", icon: FileText },
        { name: "QR Donors", path: "/admin/qr-donors", icon: QrCode },
    ];

    // Helper due to missing import in navItems
    function FileText(props: any) {
        return (
            <svg
                {...props}
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" x2="8" y1="13" y2="13" />
                <line x1="16" x2="8" y1="17" y2="17" />
                <line x1="10" x2="8" y1="9" y2="9" />
            </svg>
        )
    }

    if (verifying) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    const SidebarContent = () => (
        <div className="flex flex-col h-full text-white">
            {/* Logo Area */}
            <div className="h-20 flex items-center px-6 border-b border-white/10">
                <div className="w-10 h-10 bg-yellow-500 rounded flex items-center justify-center text-white font-bold text-xl mr-3">
                    A
                </div>
                <div>
                    <h1 className="font-bold text-lg">AdminPanel</h1>
                    <p className="text-xs text-gray-400 truncate w-32">{userEmail}</p>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = location.pathname.startsWith(item.path);
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`
                                flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                                ${isActive
                                    ? "bg-yellow-500 text-white shadow-lg shadow-yellow-500/20 font-medium translate-x-1"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"}
                            `}
                        >
                            <item.icon className={`w-5 h-5 ${isActive ? "text-white" : "text-current"}`} />
                            <span>{item.name}</span>
                            {isActive && (
                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white opacity-50" />
                            )}
                        </Link>
                    )
                })}
            </div>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-white/10 space-y-2">
                <a href="/" target="_blank" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                    <LayoutDashboard className="w-5 h-5" />
                    <span>View Site</span>
                </a>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    <span>Sign Out</span>
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex font-sans">
            <Toaster />

            {/* Mobile Sidebar Overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar Desktop */}
            <aside
                className={`
                    fixed lg:static inset-y-0 left-0 z-50
                    bg-[#1e1e2d] shadow-xl transform transition-transform duration-300 ease-in-out
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
                    ${sidebarOpen ? "lg:w-72" : "lg:w-20 overflow-hidden"}
                `}
            >
                {sidebarOpen ? (
                    <SidebarContent />
                ) : (
                    // Collapsed state (simplified)
                    <div className="flex flex-col h-full items-center py-6 text-white bg-[#1e1e2d]">
                        <div className="w-10 h-10 bg-yellow-500 rounded flex items-center justify-center text-white font-bold text-xl mb-8">A</div>
                        <div className="space-y-4">
                            {navItems.map((item) => (
                                <Link key={item.path} to={item.path} title={item.name} className={`p-3 rounded-lg block transition-colors ${location.pathname.startsWith(item.path) ? "bg-yellow-500 text-white" : "text-gray-400 hover:bg-white/10"}`}>
                                    <item.icon className="w-6 h-6" />
                                </Link>
                            ))}
                        </div>
                        <div className="mt-auto">
                            <button onClick={handleLogout} className="p-3 text-red-400 hover:bg-white/10 rounded-lg">
                                <LogOut className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                )}
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-h-screen overflow-hidden bg-gray-50/50">
                <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 lg:px-10 shadow-sm z-10 sticky top-0">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setMobileOpen(true)}
                            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="hidden lg:block p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="text-right hidden sm:block">
                            <div className="text-sm font-semibold text-gray-900">Admin User</div>
                            <div className="text-xs text-gray-500">{userEmail}</div>
                        </div>
                        <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                            {userEmail.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-auto p-4 lg:p-6 relative">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10 pointer-events-none" />
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
