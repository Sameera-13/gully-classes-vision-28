import { useEffect, useState } from "react";
import { Outlet, useNavigate, useLocation, Link } from "react-router-dom";
import {
    LayoutDashboard,
    FileText,
    Users,
    LogOut,
    Menu,
    X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster } from "sonner";
import logo from "@/assets/logo-main.png";

export default function AdminLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);

    // Mock auth check for now
    useEffect(() => {
        const session = localStorage.getItem("admin_session");
        if (!session && location.pathname !== "/admin/login") {
            navigate("/admin/login");
        }
    }, [navigate, location]);

    const handleLogout = () => {
        localStorage.removeItem("admin_session");
        navigate("/admin/login");
    };

    const navItems = [
        { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
        { name: "Internship Applications", path: "/admin/internships", icon: Users },
        // { name: "Donations", path: "/admin/donations", icon: Heart }, // Future
        // { name: "Contact Messages", path: "/admin/messages", icon: MessageSquare }, // Future
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">
            <Toaster />

            {/* Mobile Sidebar Overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed lg:static inset-y-0 left-0 z-50
                    w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
                    ${sidebarOpen ? "lg:w-64" : "lg:w-20"}
                `}
            >
                <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
                    <div className="flex items-center gap-3 overflow-hidden">
                        <img src={logo} alt="Logo" className="w-8 h-8 rounded-full" />
                        <span className={`font-bold text-primary truncate transition-opacity ${!sidebarOpen && "lg:opacity-0"}`}>
                            Admin Panel
                        </span>
                    </div>
                    <button
                        onClick={() => setMobileOpen(false)}
                        className="lg:hidden text-gray-500"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`
                                flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors
                                ${location.pathname === item.path
                                    ? "bg-primary text-white"
                                    : "text-gray-600 hover:bg-gray-100"}
                            `}
                        >
                            <item.icon className="w-5 h-5 flex-shrink-0" />
                            <span className={`whitespace-nowrap transition-opacity ${!sidebarOpen && "lg:opacity-0"}`}>
                                {item.name}
                            </span>
                        </Link>
                    ))}
                </div>

                <div className="absolute bottom-4 left-0 right-0 px-4">
                    <Button
                        variant="ghost"
                        className={`w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 ${!sidebarOpen && "justify-center px-0"}`}
                        onClick={handleLogout}
                    >
                        <LogOut className="w-5 h-5" />
                        <span className={`ml-3 transition-opacity ${!sidebarOpen && "lg:hidden"}`}>
                            Logout
                        </span>
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
                    <button
                        onClick={() => setMobileOpen(true)}
                        className="lg:hidden p-2 text-gray-600"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="hidden lg:block p-2 text-gray-400 hover:text-gray-600"
                    >
                        <Menu className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-4">
                        <div className="text-sm text-right hidden sm:block">
                            <div className="font-medium text-gray-900">Admin User</div>
                            <div className="text-xs text-gray-500">admin@gullyclasses.org</div>
                        </div>
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                            A
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-auto p-4 lg:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
