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
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Profile {
    id: string;
    updated_at: string;
    username: string;
    full_name: string;
    avatar_url: string;
    website: string;
    email: string; // Note: Email might not be directly in profiles depending on schema, usually it's in auth.users but often replicated or accessible via join. 
    // For now assuming we might strictly display what's in profiles or fetch user data. 
    // Actually, Supabase profiles usually don't have email unless synced. 
    // Let's stick to what we see in AdminLayout check: `from('profiles').select('role')`.
    // We will fetch profiles and hopefully display available info.
    role: string;
}

export default function Users() {
    const [users, setUsers] = useState<Profile[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            // In a real Supabase app, listing *all* users (auth.users) requires Service Role or specific query.
            // We'll fetch from 'profiles' table which usually mirrors public user info.
            const { data, error } = await supabase
                .from("profiles")
                .select("*")
                .order("updated_at", { ascending: false });

            if (error) throw error;
            setUsers(data || []);
        } catch (error) {
            console.error("Error fetching users:", error);
            toast.error("Failed to load users.");
        } finally {
            setLoading(false);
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
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                    Registered Users
                </h2>
                <p className="text-muted-foreground">
                    View all registered users and their roles.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Users List</CardTitle>
                </CardHeader>
                <CardContent>
                    {users.length === 0 ? (
                        <div className="text-center py-12 text-muted-foreground">
                            No users found.
                        </div>
                    ) : (
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Updated At</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {users.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell className="font-mono text-xs">
                                                {user.id}
                                            </TableCell>
                                            <TableCell className="capitalize">
                                                {user.role || "User"}
                                            </TableCell>
                                            <TableCell>
                                                {new Date(user.updated_at).toLocaleDateString()}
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
