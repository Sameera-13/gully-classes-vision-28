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
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

interface InternshipApp {
    id: string;
    created_at: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    college: string;
    role: string;
    cover_letter: string;
}

export default function InternshipApplications() {
    const [applications, setApplications] = useState<InternshipApp[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const { data, error } = await supabase
                .from("internships")
                .select("*")
                .order("created_at", { ascending: false });

            if (error) throw error;
            setApplications(data || []);
        } catch (error) {
            console.error("Error fetching applications:", error);
            toast.error("Failed to load applications.");
        } finally {
            setLoading(false);
        }
    };

    const deleteApplication = async (id: string) => {
        if (!confirm("Are you sure you want to delete this application?")) return;

        try {
            const { error } = await supabase.from("internships").delete().eq("id", id);
            if (error) throw error;
            setApplications(applications.filter(app => app.id !== id));
            toast.success("Application deleted");
        } catch (error) {
            toast.error("Failed to delete application");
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
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">Internship Applications</h2>
                <p className="text-muted-foreground">Manage and review incoming applications.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Applications List</CardTitle>
                </CardHeader>
                <CardContent>
                    {applications.length === 0 ? (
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
                                        <TableHead>College</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Applied Date</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {applications.map((app) => (
                                        <TableRow key={app.id}>
                                            <TableCell className="font-medium">
                                                {app.first_name} {app.last_name}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-col">
                                                    <span>{app.email}</span>
                                                    <span className="text-xs text-muted-foreground">{app.phone}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>{app.college}</TableCell>
                                            <TableCell className="capitalize">{app.role}</TableCell>
                                            <TableCell>
                                                {format(new Date(app.created_at), "MMM d, yyyy")}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button size="icon" variant="ghost" onClick={() => deleteApplication(app.id)}>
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
