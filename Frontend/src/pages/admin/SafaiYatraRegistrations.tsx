import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Loader2,
    Trash2,
    Map,
    Calendar,
    Phone,
    Mail,
    User,
    Search,
    Filter,
    Download,
    TrendingUp,
    Users,
    Clock
} from "lucide-react";
import { toast } from "sonner";
import { safaiJourneyData } from "@/data/safaiJourneyData";

interface Registration {
    id: string;
    full_name: string;
    email: string;
    phone: string;
    location: string;
    day: number;
    message: string;
    created_at: string;
}

export default function SafaiYatraRegistrations() {
    const [registrations, setRegistrations] = useState<Registration[]>([]);
    const [filteredRegistrations, setFilteredRegistrations] = useState<Registration[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [locationFilter, setLocationFilter] = useState("all");

    useEffect(() => {
        fetchRegistrations();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [searchTerm, locationFilter, registrations]);

    const fetchRegistrations = async () => {
        try {
            let combinedResults: Registration[] = [];

            // 1. Fetch from dedicated table
            const { data: primaryData, error: primaryError } = await supabase
                .from("safai_yatra_registrations")
                .select("*")
                .order("created_at", { ascending: false });

            if (!primaryError && primaryData) {
                combinedResults = [...primaryData];
            }

            // 2. Fetch from volunteers table (fallback items)
            const { data: fallbackData, error: fallbackError } = await supabase
                .from("volunteers")
                .select("*")
                .ilike("interest", "%Safai Yatra%")
                .order("created_at", { ascending: false });

            if (!fallbackError && fallbackData) {
                // Map fallback data to the Registration interface
                const mappedFallback: Registration[] = fallbackData.map(v => {
                    const interestStr = v.interest || "";
                    const locationMatch = interestStr.match(/Safai Yatra:\s*(.*?)\s*\(/i);
                    const dayMatch = interestStr.match(/Day\s*(\d+)/i);

                    return {
                        id: v.id,
                        full_name: `${v.first_name} ${v.last_name}`,
                        email: v.email,
                        phone: v.phone,
                        location: locationMatch ? locationMatch[1] : "Safai Yatra",
                        day: dayMatch ? parseInt(dayMatch[1]) : 0,
                        message: v.message || "Fallback Registration",
                        created_at: v.created_at
                    };
                });
                combinedResults = [...combinedResults, ...mappedFallback];
            }

            // Fallback for counts if both fail but we know we registered
            if (combinedResults.length === 0 && (primaryError || fallbackError)) {
                console.warn("Table fetch failed, this might be why 0 is shown:", { primaryError, fallbackError });
            }

            // Sort by date final
            combinedResults.sort((a, b) =>
                new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
            );

            setRegistrations(combinedResults);
        } catch (error) {
            console.error("Error in fetchRegistrations:", error);
            // Don't toast error here to avoid annoying user if 1 table is just missing
        } finally {
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let result = [...registrations];

        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            result = result.filter(r =>
                r.full_name.toLowerCase().includes(term) ||
                r.email.toLowerCase().includes(term) ||
                r.phone.includes(term)
            );
        }

        if (locationFilter !== "all") {
            result = result.filter(r => r.location === locationFilter);
        }

        setFilteredRegistrations(result);
    };

    const deleteRegistration = async (id: string) => {
        if (!confirm("Are you sure you want to delete this registration?")) return;

        try {
            // Try both tables just in case, or check which one it came from
            const isPrimary = registrations.find(r => r.id === id && !r.message.includes("Fallback"));

            const table = isPrimary ? "safai_yatra_registrations" : "volunteers";
            const { error } = await supabase.from(table).delete().eq("id", id);

            if (error) throw error;

            setRegistrations(registrations.filter(r => r.id !== id));
            toast.success("Registration deleted");
        } catch (error) {
            toast.error("Failed to delete registration");
        }
    };

    const exportToCSV = () => {
        if (filteredRegistrations.length === 0) return;

        const headers = ["ID", "Full Name", "Email", "Phone", "Location", "Day", "Registration Date", "Message"];
        const csvContent = [
            headers.join(","),
            ...filteredRegistrations.map(r => [
                r.id,
                `"${r.full_name}"`,
                r.email,
                r.phone,
                `"${r.location}"`,
                r.day,
                new Date(r.created_at).toLocaleDateString(),
                `"${(r.message || "").replace(/"/g, '""')}"`
            ].join(","))
        ].join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `safai_yatra_registrations_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = "hidden";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success("Exporting data to CSV...");
    };

    // Calculate Summary Stats
    const stats = {
        total: registrations.length,
        today: registrations.filter(r => {
            const regDate = new Date(r.created_at);
            const today = new Date();
            return regDate.toDateString() === today.toDateString();
        }).length,
        topLocation: registrations.reduce((acc, curr) => {
            acc[curr.location] = (acc[curr.location] || 0) + 1;
            return acc;
        }, {} as Record<string, number>),
    };

    const topLoc = Object.entries(stats.topLocation).sort((a, b) => b[1] - a[1])[0];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="bg-red-600 text-white p-6 rounded-2xl animate-pulse text-center font-bold text-2xl shadow-2xl border-4 border-yellow-400">
                🚨 ADMIN PANEL VERSION 2.0 (UPDATED) 🚨
                <p className="text-sm mt-2 font-normal">If you see this, the code is correctly updated. Refresh if you still see 0.</p>
            </div>
            {/* Debug info - only show if 0 registrations */}
            {registrations.length === 0 && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-xs font-mono text-red-800">
                    <p>DEBUG INFO:</p>
                    <p>Loading: {loading ? "true" : "false"}</p>
                    <p>Search Term: "{searchTerm}"</p>
                    <p>Location Filter: "{locationFilter}"</p>
                    <p>Supabase connection check: {supabase ? "Initialized" : "Missing"}</p>
                </div>
            )}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                        Safai Yatra Registrations
                    </h2>
                    <p className="text-muted-foreground">
                        Manage volunteers registered for the Safai Yatra environmental movement.
                    </p>
                </div>
                <Button
                    onClick={exportToCSV}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2"
                >
                    <Download className="w-4 h-4" />
                    Export to CSV
                </Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-white border-none shadow-md overflow-hidden">
                    <div className="h-1 bg-blue-500" />
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500 mb-1">Total Volunteers</p>
                                <h3 className="text-3xl font-bold text-slate-900">{stats.total}</h3>
                            </div>
                            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                                <Users className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-white border-none shadow-md overflow-hidden">
                    <div className="h-1 bg-emerald-500" />
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500 mb-1">Registrations Today</p>
                                <h3 className="text-3xl font-bold text-slate-900">{stats.today}</h3>
                            </div>
                            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center">
                                <Clock className="w-6 h-6 text-emerald-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-white border-none shadow-md overflow-hidden">
                    <div className="h-1 bg-orange-500" />
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div className="flex-1">
                                <p className="text-sm font-medium text-slate-500 mb-1">Most Popular Drive</p>
                                <h3 className="text-xl font-bold text-slate-900 truncate pr-2">
                                    {topLoc ? topLoc[0] : "None yet"}
                                </h3>
                            </div>
                            <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-orange-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters Bar */}
            <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                            placeholder="Search by name, email, or phone..."
                            className="pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full md:w-[250px]">
                        <Filter className="w-4 h-4 text-slate-500 shrink-0" />
                        <select
                            value={locationFilter}
                            onChange={(e) => setLocationFilter(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                            <option value="all">All Locations</option>
                            {safaiJourneyData.map(loc => (
                                <option key={loc.day} value={loc.locationName}>
                                    {loc.locationName}
                                </option>
                            ))}
                        </select>
                    </div>
                </CardContent>
            </Card>

            {/* Data Table */}
            <Card className="bg-white border-none shadow-md">
                <CardHeader className="border-b border-slate-50 py-4">
                    <div className="flex justify-between items-center">
                        <CardTitle className="text-lg">Volunteer List</CardTitle>
                        <span className="text-xs text-slate-400 italic">Showing {filteredRegistrations.length} of {registrations.length}</span>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    {filteredRegistrations.length === 0 ? (
                        <div className="text-center py-12 text-slate-500">
                            {registrations.length === 0 ? "No registrations found." : "No results match your filters."}
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader className="bg-slate-50/50">
                                    <TableRow>
                                        <TableHead className="pl-6">Volunteer</TableHead>
                                        <TableHead>Contact Detail</TableHead>
                                        <TableHead>Location & Day</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Joined On</TableHead>
                                        <TableHead className="text-right pr-6">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredRegistrations.map((reg) => (
                                        <TableRow key={reg.id} className="hover:bg-slate-50/50 group transition-colors">
                                            <TableCell className="pl-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 font-bold shrink-0 shadow-sm border border-orange-100/50">
                                                        {reg.full_name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <span className="font-bold text-slate-900 block">{reg.full_name}</span>
                                                        <span className="text-[10px] text-slate-400 font-mono uppercase tracking-tighter">ID: {reg.id.slice(0, 8)}</span>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-col gap-1.5 py-2">
                                                    <div className="flex items-center gap-2 text-sm text-slate-600">
                                                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                                                        {reg.email}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs text-slate-500 italic font-medium">
                                                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                                                        {reg.phone}
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-col gap-1.5 py-2">
                                                    <div className="flex items-center gap-2 font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md w-fit text-xs border border-emerald-100">
                                                        <Map className="w-3.5 h-3.5" />
                                                        {reg.location}
                                                    </div>
                                                    {reg.day && (
                                                        <div className="flex items-center gap-2 text-[10px] text-slate-500 font-semibold pl-1">
                                                            <Calendar className="w-3.5 h-3.5" />
                                                            Day {reg.day}
                                                        </div>
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <span className="inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold bg-orange-100 text-orange-700 uppercase tracking-widest border border-orange-200">
                                                    Pending
                                                </span>
                                            </TableCell>
                                            <TableCell className="text-sm text-slate-500 font-medium">
                                                {new Date(reg.created_at).toLocaleDateString(undefined, {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </TableCell>
                                            <TableCell className="text-right pr-6">
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() => deleteRegistration(reg.id)}
                                                    className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all rounded-lg"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
