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
import { Loader2, Trash2, Map, Calendar, Phone, Mail, User } from "lucide-react";
import { toast } from "sonner";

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
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRegistrations();
    }, []);

    const fetchRegistrations = async () => {
        try {
            // 1. Fetch from dedicated table
            const { data: primaryData, error: primaryError } = await supabase
                .from("safai_yatra_registrations")
                .select("*")
                .order("created_at", { ascending: false });

            // 2. Fetch from volunteers table (fallback items)
            const { data: fallbackData } = await supabase
                .from("volunteers")
                .select("*")
                .ilike("interest", "%Safai Yatra%")
                .order("created_at", { ascending: false });

            // Map fallback data to the Registration interface
            const mappedFallback: Registration[] = (fallbackData || []).map(v => {
                // Try to extract location info from the interest string "Safai Yatra: Location (Day X)"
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

            // Combine and sort by date
            const combined = [...(primaryData || []), ...mappedFallback].sort((a, b) =>
                new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
            );

            setRegistrations(combined);
        } catch (error) {
            console.error("Error fetching registrations:", error);
            toast.error("Failed to load registrations.");
        } finally {
            setLoading(false);
        }
    };

    const deleteRegistration = async (id: string) => {
        if (!confirm("Are you sure you want to delete this registration?")) return;

        try {
            const { error } = await supabase
                .from("safai_yatra_registrations")
                .delete()
                .eq("id", id);

            if (error) throw error;

            setRegistrations(registrations.filter(r => r.id !== id));
            toast.success("Registration deleted");
        } catch (error) {
            toast.error("Failed to delete registration");
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                        Safai Yatra Registrations
                    </h2>
                    <p className="text-muted-foreground">
                        Manage volunteers registered for the Safai Yatra campaign.
                    </p>
                </div>
                <div className="bg-orange-50 px-4 py-2 rounded-lg border border-orange-100">
                    <span className="text-sm font-medium text-orange-700">Total: {registrations.length}</span>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Volunteer List</CardTitle>
                </CardHeader>
                <CardContent>
                    {registrations.length === 0 ? (
                        <div className="text-center py-12 text-muted-foreground">
                            No registrations found.
                        </div>
                    ) : (
                        <div className="rounded-md border overflow-hidden">
                            <Table>
                                <TableHeader className="bg-slate-50">
                                    <TableRow>
                                        <TableHead className="w-[180px]">Volunteer</TableHead>
                                        <TableHead>Contact Info</TableHead>
                                        <TableHead>Cleanup Detail</TableHead>
                                        <TableHead>Message</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {registrations.map((reg) => (
                                        <TableRow key={reg.id} className="hover:bg-slate-50/50">
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                                                        <User className="w-4 h-4" />
                                                    </div>
                                                    <span className="font-semibold text-slate-900">{reg.full_name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-col gap-1 text-sm">
                                                    <div className="flex items-center gap-1.5 text-slate-600">
                                                        <Mail className="w-3.5 h-3.5" />
                                                        {reg.email}
                                                    </div>
                                                    <div className="flex items-center gap-1.5 text-slate-500">
                                                        <Phone className="w-3.5 h-3.5" />
                                                        {reg.phone}
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-col gap-1">
                                                    <div className="flex items-center gap-1.5 font-medium text-orange-700">
                                                        <Map className="w-3.5 h-3.5" />
                                                        {reg.location}
                                                    </div>
                                                    {reg.day && (
                                                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                                            <Calendar className="w-3.5 h-3.5" />
                                                            Day {reg.day}
                                                        </div>
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell className="max-w-[200px]">
                                                <p className="text-sm text-slate-600 line-clamp-2 italic">
                                                    {reg.message || "-"}
                                                </p>
                                            </TableCell>
                                            <TableCell className="text-sm text-slate-500">
                                                {new Date(reg.created_at).toLocaleDateString()}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() => deleteRegistration(reg.id)}
                                                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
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
