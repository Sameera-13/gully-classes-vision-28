import { useEffect, useState } from "react";
import { ManualDonorModal } from "@/components/admin/ManualDonorModal";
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
import {
    Loader2,
    Search,
    Edit,
    Trash2,
    Calendar as CalendarIcon,
    ChevronLeft,
    ChevronRight,
    ArrowUpDown,
    Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { format } from "date-fns";

interface Donation {
    id: string;
    created_at: string;
    donor_name: string;
    donor_email: string;
    donor_phone: string;
    donor_address: string;
    donor_pan: string;
    amount: number;
    currency: string;
    status: string;
    payment_method: string;
    is_zakat: boolean;
    type: string;
    source: string;
}

export default function ManualDonations() {
    const [donations, setDonations] = useState<Donation[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [dateFilter, setDateFilter] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20;

    // Edit State
    const [editingDonor, setEditingDonor] = useState<Donation | null>(null);
    const [editFormData, setEditFormData] = useState({
        donor_name: "",
        donor_email: "",
        donor_phone: "",
        donor_pan: "",
        donor_address: "",
        amount: "",
        type: "general"
    });
    const [editLoading, setEditLoading] = useState(false);

    // Delete State
    const [deletingId, setDeletingId] = useState<string | null>(null);

    useEffect(() => {
        fetchDonations();

        // Realtime subscription (though user says not to modify current, 
        // we can have our own local update logic for this specific page)
        const channel = supabase
            .channel("manual-donations-admin")
            .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "donations" },
                () => {
                    fetchDonations();
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const fetchDonations = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from("donations")
                .select("*")
                .or('payment_method.eq.manual,source.eq.admin')
                .order("created_at", { ascending: false });

            if (error) throw error;
            setDonations(data || []);
        } catch (error) {
            console.error("Error fetching manual donations:", error);
            toast.error("Failed to load records.");
        } finally {
            setLoading(false);
        }
    };

    const handleEditClick = (donation: Donation) => {
        if (donation.source !== 'admin') {
            toast.error("Website donations cannot be edited from this section.");
            return;
        }
        setEditingDonor(donation);
        setEditFormData({
            donor_name: donation.donor_name || "",
            donor_email: donation.donor_email || "",
            donor_phone: donation.donor_phone || "",
            donor_pan: donation.donor_pan || "",
            donor_address: donation.donor_address || "",
            amount: donation.amount.toString(),
            type: donation.type || (donation.is_zakat ? "zakat" : "general")
        });
    };

    const handleEditSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingDonor) return;

        setEditLoading(true);
        try {
            const { error } = await supabase
                .from("donations")
                .update({
                    donor_name: editFormData.donor_name,
                    donor_email: editFormData.donor_email,
                    donor_phone: editFormData.donor_phone,
                    donor_pan: editFormData.donor_pan,
                    donor_address: editFormData.donor_address,
                    amount: parseFloat(editFormData.amount),
                    type: editFormData.type,
                    is_zakat: editFormData.type === 'zakat'
                })
                .eq("id", editingDonor.id);

            if (error) throw error;

            toast.success("Donor updated successfully");
            setEditingDonor(null);
            fetchDonations();
        } catch (error: any) {
            toast.error(error.message || "Update failed");
        } finally {
            setEditLoading(false);
        }
    };

    const handleDeleteConfirm = async () => {
        if (!deletingId) return;

        try {
            const { error } = await supabase
                .from("donations")
                .delete()
                .eq("id", deletingId)
                .eq("source", "admin"); // Extra safety check

            if (error) throw error;

            toast.success("Donor removed");
            setDeletingId(null);
            fetchDonations();
        } catch (error: any) {
            toast.error(error.message || "Delete failed");
        }
    };

    // Filter Logic
    const filteredDonations = donations.filter(d => {
        const matchesSearch =
            (d.donor_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                d.donor_phone?.includes(searchTerm));

        const matchesDate = !dateFilter || d.created_at.startsWith(dateFilter);

        return matchesSearch && matchesDate;
    });

    // Pagination Logic
    const totalPages = Math.ceil(filteredDonations.length / itemsPerPage);
    const paginatedDonations = filteredDonations.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    if (loading && donations.length === 0) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 font-display">
                        Manual Donors Records
                    </h2>
                    <p className="text-muted-foreground">
                        Manage all manually entered donation records.
                    </p>
                </div>
                <div className="flex gap-3">
                    <ManualDonorModal onSuccess={fetchDonations} />
                </div>
            </div>

            {/* Filters */}
            <Card className="border-none shadow-sm bg-white">
                <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by name or phone..."
                                className="pl-10"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="relative w-full md:w-64">
                            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                type="date"
                                className="pl-10"
                                value={dateFilter}
                                onChange={(e) => setDateFilter(e.target.value)}
                            />
                        </div>
                        <Button variant="outline" onClick={() => { setSearchTerm(""); setDateFilter(""); }} className="gap-2">
                            Reset
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-none shadow-md overflow-hidden bg-white">
                <CardHeader className="bg-emerald-50/50 border-b border-emerald-100">
                    <CardTitle className="text-emerald-900 flex items-center gap-2">
                        <Filter className="w-4 h-4" />
                        Records List
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-gray-50/50">
                                    <TableHead className="font-bold">Donor Details</TableHead>
                                    <TableHead className="font-bold">Contact</TableHead>
                                    <TableHead className="font-bold text-right">Amount</TableHead>
                                    <TableHead className="font-bold">Type</TableHead>
                                    <TableHead className="font-bold">Location</TableHead>
                                    <TableHead className="font-bold">Date</TableHead>
                                    <TableHead className="font-bold text-center">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {paginatedDonations.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                                            No matching records found.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    paginatedDonations.map((donation) => (
                                        <TableRow key={donation.id} className="hover:bg-emerald-50/20 transition-colors">
                                            <TableCell>
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-gray-900">{donation.donor_name}</span>
                                                    <span className="text-xs text-muted-foreground">{donation.donor_email}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-sm">
                                                {donation.donor_phone || "N/A"}
                                            </TableCell>
                                            <TableCell className="text-right font-bold text-emerald-700">
                                                ₹{donation.amount.toLocaleString()}
                                            </TableCell>
                                            <TableCell>
                                                {donation.type === 'zakat' ? (
                                                    <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none">Zakat</Badge>
                                                ) : (
                                                    <Badge variant="outline" className="text-blue-600 border-blue-200">General</Badge>
                                                )}
                                            </TableCell>
                                            <TableCell className="max-w-[150px] truncate text-sm text-muted-foreground" title={donation.donor_address}>
                                                {donation.donor_address || "N/A"}
                                            </TableCell>
                                            <TableCell className="text-sm text-muted-foreground">
                                                {format(new Date(donation.created_at), "MMM dd, yyyy")}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center justify-center gap-2">
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                                        onClick={() => handleEditClick(donation)}
                                                        disabled={donation.source !== 'admin'}
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </Button>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                                        onClick={() => setDeletingId(donation.id)}
                                                        disabled={donation.source !== 'admin'}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-between px-2">
                    <p className="text-sm text-muted-foreground">
                        Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredDonations.length)} of {filteredDonations.length} records
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <span className="text-sm font-medium">Page {currentPage} of {totalPages}</span>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages}
                        >
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            <Dialog open={!!editingDonor} onOpenChange={(open) => !open && setEditingDonor(null)}>
                <DialogContent className="sm:max-w-[550px]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-display text-emerald-900">Edit Donor Record</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleEditSave} className="space-y-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-xs font-bold uppercase text-muted-foreground">Full Name</Label>
                                <Input
                                    value={editFormData.donor_name}
                                    onChange={(e) => setEditFormData({ ...editFormData, donor_name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs font-bold uppercase text-muted-foreground">Email</Label>
                                <Input
                                    type="email"
                                    value={editFormData.donor_email}
                                    onChange={(e) => setEditFormData({ ...editFormData, donor_email: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-xs font-bold uppercase text-muted-foreground">Phone</Label>
                                <Input
                                    value={editFormData.donor_phone}
                                    onChange={(e) => setEditFormData({ ...editFormData, donor_phone: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs font-bold uppercase text-muted-foreground">PAN Card</Label>
                                <Input
                                    value={editFormData.donor_pan}
                                    onChange={(e) => setEditFormData({ ...editFormData, donor_pan: e.target.value.toUpperCase() })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-xs font-bold uppercase text-muted-foreground">Address</Label>
                            <Textarea
                                value={editFormData.donor_address}
                                onChange={(e) => setEditFormData({ ...editFormData, donor_address: e.target.value })}
                                required
                                className="min-h-[80px]"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-xs font-bold uppercase text-muted-foreground">Amount (₹)</Label>
                                <Input
                                    type="number"
                                    value={editFormData.amount}
                                    onChange={(e) => setEditFormData({ ...editFormData, amount: e.target.value })}
                                    required
                                    className="font-bold text-emerald-700 bg-emerald-50/30"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs font-bold uppercase text-muted-foreground">Donation Type</Label>
                                <Select
                                    value={editFormData.type}
                                    onValueChange={(val) => setEditFormData({ ...editFormData, type: val })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="general">General</SelectItem>
                                        <SelectItem value="zakat">Zakat</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <DialogFooter className="pt-4">
                            <Button type="button" variant="outline" onClick={() => setEditingDonor(null)}>Cancel</Button>
                            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700" disabled={editLoading}>
                                {editLoading ? "Saving..." : "Update Record"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation */}
            <AlertDialog open={!!deletingId} onOpenChange={(open) => !open && setDeletingId(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure you want to delete this donor?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently remove the donor record and update all live trackers.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDeleteConfirm} className="bg-red-500 hover:bg-red-600">
                            Delete Record
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
