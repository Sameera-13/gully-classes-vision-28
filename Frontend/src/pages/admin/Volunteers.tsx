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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface Volunteer {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    interest: string;
    message: string;
    status: string;
    created_at: string;
}

export default function Volunteers() {
    const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchVolunteers();
    }, []);

    const fetchVolunteers = async () => {
        try {
            const { data, error } = await supabase
                .from("volunteers")
                .select("*")
                .order("created_at", { ascending: false });

            if (error) throw error;
            setVolunteers(data || []);
        } catch (error) {
            console.error("Error fetching volunteers:", error);
            toast.error("Failed to load volunteers.");
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id: string, newStatus: string) => {
        try {
            const { error } = await supabase
                .from("volunteers")
                .update({ status: newStatus })
                .eq("id", id);

            if (error) throw error;

            setVolunteers(volunteers.map(v => v.id === id ? { ...v, status: newStatus } : v));
            toast.success(`Status updated to ${newStatus}`);
        } catch (error) {
            toast.error("Failed to update status");
        }
    };

    const deleteVolunteer = async (id: string) => {
        if (!confirm("Are you sure you want to delete this record?")) return;

        try {
            const { error } = await supabase.from("volunteers").delete().eq("id", id);
            if (error) throw error;
            setVolunteers(volunteers.filter(v => v.id !== id));
            toast.success("Record deleted");
        } catch (error) {
            toast.error("Failed to delete record");
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                    Volunteer Applications
                </h2>
                <p className="text-muted-foreground">
                    Manage and review volunteer registrations.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Volunteers List</CardTitle>
                </CardHeader>
                <CardContent>
                    {volunteers.length === 0 ? (
                        <div className="text-center py-12 text-muted-foreground">
                            No applications found.
                        </div>
                    ) : (
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Contact</TableHead>
                                        <TableHead>Interest</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {volunteers.map((volunteer) => (
                                        <TableRow key={volunteer.id}>
                                            <TableCell className="font-medium">
                                                {volunteer.first_name} {volunteer.last_name}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-col">
                                                    <span>{volunteer.email}</span>
                                                    <span className="text-xs text-muted-foreground">
                                                        {volunteer.phone}
                                                    </span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="capitalize">
                                                {volunteer.interest}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        volunteer.status === "approved"
                                                            ? "default"
                                                            : volunteer.status === "rejected"
                                                                ? "destructive"
                                                                : "secondary"
                                                    }
                                                >
                                                    {volunteer.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                {new Date(volunteer.created_at).toLocaleDateString()}
                                            </TableCell>
                                            <TableCell className="text-right space-x-2">
                                                {volunteer.status === "pending" && (
                                                    <>
                                                        <Button size="sm" variant="outline" onClick={() => updateStatus(volunteer.id, 'approved')}>
                                                            Approve
                                                        </Button>
                                                        <Button size="sm" variant="outline" className="text-red-500 hover:text-red-600" onClick={() => updateStatus(volunteer.id, 'rejected')}>
                                                            Reject
                                                        </Button>
                                                    </>
                                                )}
                                                <Button size="icon" variant="ghost" onClick={() => deleteVolunteer(volunteer.id)}>
                                                    <Trash2 className="w-4 h-4 text-red-500" />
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
