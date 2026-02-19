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
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Donation {
    id: string;
    created_at: string;
    donor_name: string;
    donor_email: string;
    amount: number;
    currency: string;
    status: string;
    payment_method: string;
    is_zakat: boolean;
}

export default function Donations() {
    const [donations, setDonations] = useState<Donation[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDonations();

        // Realtime subscription
        const channel = supabase
            .channel("admin-donations")
            .on(
                "postgres_changes",
                { event: "INSERT", schema: "public", table: "donations" },
                (payload) => {
                    const newDonation = payload.new as Donation;
                    setDonations((prev) => [newDonation, ...prev]);
                    toast.info(`New Donation Received: ₹${newDonation.amount}`);
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const fetchDonations = async () => {
        try {
            const { data, error } = await supabase
                .from("donations")
                .select("*")
                .order("created_at", { ascending: false });

            if (error) throw error;
            setDonations(data || []);
        } catch (error) {
            console.error("Error fetching donations:", error);
            toast.error("Failed to load donations.");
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
                    Donation History
                </h2>
                <p className="text-muted-foreground">
                    View details of all received donations.
                </p>

            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                    {donations.length === 0 ? (
                        <div className="text-center py-12 text-muted-foreground">
                            No donations recorded yet.
                        </div>
                    ) : (
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Donor</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Type</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Method</TableHead>
                                        <TableHead>Date</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {donations.map((donation) => (
                                        <TableRow key={donation.id}>
                                            <TableCell>
                                                <div className="flex flex-col">
                                                    <span className="font-medium">{donation.donor_name || "Anonymous"}</span>
                                                    <span className="text-xs text-muted-foreground">
                                                        {donation.donor_email}
                                                    </span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="font-bold text-primary">
                                                ₹{donation.amount}
                                            </TableCell>
                                            <TableCell>
                                                {donation.is_zakat ? (
                                                    <Badge variant="outline" className="border-emerald-500 text-emerald-600 bg-emerald-50">Zakat</Badge>
                                                ) : (
                                                    <Badge variant="outline" className="border-blue-500 text-blue-600 bg-blue-50">General</Badge>
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        donation.status === "success"
                                                            ? "default"
                                                            : "destructive"
                                                    }
                                                >
                                                    {donation.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="capitalize">
                                                {donation.payment_method || "Online"}
                                            </TableCell>
                                            <TableCell>
                                                {new Date(donation.created_at).toLocaleDateString()}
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
